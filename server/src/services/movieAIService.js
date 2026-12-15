const { ChatGroq } = require("@langchain/groq");
const { z } = require("zod");
const { tool } = require("@langchain/core/tools");
const { SystemMessage, HumanMessage, AIMessage, ToolMessage } = require("@langchain/core/messages");
const Movie = require("../models/Movie");
const Screening = require("../models/Screening");
const Booking = require("../models/Booking");


const llm = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
    temperature: 0
});

const searchMoviesTool = tool(
    async ({ genre, minRating, ratingOperator }) => {
        const filter = {};

        if (genre) {
            filter.genres = { $regex: genre, $options: "i" };
        }

        if (minRating !== undefined) {
            filter.rating =
                ratingOperator === "gt"
                    ? { $gt: minRating }
                    : { $gte: minRating };
        }

        return Movie.find(filter)
            .select("title genres rating description cast")
            .sort({ rating: -1, title: 1 })
            .limit(10)
            .lean();
    },
    {
        name: "search_movies",
        description:
            "Search the movie catalog by optional genre and minimum rating. Use gt for requests like 'above 9' or 'higher than 9'; use gte for 'at least 9' or '9 or above'. Returns at most 10 matches, sorted by rating.",
        schema: z.object({
            genre: z.string().optional().describe("Movie genre to search for"),
            minRating: z.number().min(0).max(10).optional()
                .describe("Rating threshold from 0 to 10"),
            ratingOperator: z.enum(["gt", "gte"]).optional()
                .describe("Use gt for strictly above; gte for at least or equal")
        })
    }
);

const findShowAvailabilityTool = tool(
    async ({ movieTitle, showDate }) => {
        const start = new Date(`${showDate}T00:00:00.000Z`);

        if (
            Number.isNaN(start.getTime()) ||
            start.toISOString().slice(0, 10) !== showDate
        ) {
            return { message: 'The requested date is invalid.', shows: [] };
        }

        const end = new Date(start);
        end.setUTCDate(end.getUTCDate() + 1);

        const escapedTitle = movieTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const movies = await Movie.find({
            title: { $regex: escapedTitle, $options: 'i' }
        }).select('_id title').lean();

        if (!movies.length) {
            return { message: 'No matching movie was found.', shows: [] };
        }

        const screenings = await Screening.find({
            movie: { $in: movies.map(movie => movie._id) },
            showDate: { $gte: start, $lt: end }
        })
            .populate('movie', 'title')
            .populate('theatre', 'name address capacity')
            .lean();

        if (!screenings.length) {
            return { message: 'No screenings were found for that movie and date.', shows: [] };
        }

        const bookings = await Booking.find({
            movie: { $in: movies.map(movie => movie._id) },
            theatre: { $in: screenings.map(screening => screening.theatre?._id).filter(Boolean) },
            showDate: { $gte: start, $lt: end }
        }).select('movie theatre showTime seats').lean();

        const shows = screenings.flatMap(screening => {
            if (!screening.theatre || !screening.movie) return [];

            return (screening.showTimings || []).map(showTime => {
                const matchingBookings = bookings.filter(booking =>
                    String(booking.movie) === String(screening.movie._id) &&
                    String(booking.theatre) === String(screening.theatre._id) &&
                    booking.showTime === showTime
                );

                const bookedSeats = new Set(
                    matchingBookings.flatMap(booking => booking.seats || [])
                ).size;

                const capacity = screening.theatre.capacity;
                const totalSeats =
                    capacity != null && Number.isFinite(Number(capacity))
                        ? Number(capacity)
                        : null;

                return {
                    movie: screening.movie.title,
                    theatre: screening.theatre.name,
                    address: screening.theatre.address,
                    date: showDate,
                    showTime,
                    totalSeats,
                    bookedSeats,
                    availableSeats: totalSeats == null
                        ? null
                        : Math.max(0, totalSeats - bookedSeats),
                    ticketPrice: screening.price
                };
            });
        });

        return { shows };
    },
    {
        name: 'find_show_availability',
        description: 'Find screenings and remaining seat counts for a movie on a specific date. Use this for questions about showtimes, theatres, ticket prices, or available seats. Do not guess the date.',
        schema: z.object({
            movieTitle: z.string().min(1).describe('Movie title to look up'),
            showDate: z.string()
                .regex(/^\d{4}-\d{2}-\d{2}$/)
                .describe('Date in YYYY-MM-DD format')
        })
    }
);

const movieChatLlm = llm.bindTools([
    searchMoviesTool,
    findShowAvailabilityTool
]);

const chatAboutMovies = async (conversation) => {
    const messages = [
        new SystemMessage(
            [
        "Answer questions using the movie catalog. Use search_movies whenever the question needs catalog information.",
        "If there are no matches, say so clearly. Never invent movie details.",
        "When recommending movies, use a short introduction followed by a readable bullet list.",
        "For each movie, include its title, rating out of 10, and genres.",
        "Include description or cast only when useful and present in the results.",
        "Do not use Markdown tables. Keep the answer concise and friendly.",
        "Format recommendations as plain-text bullets: • Title — rating/10 — genres",
      "Do not use Markdown formatting or tables.",
      "Only claim movies are above a rating threshold if each listed rating is strictly greater than it.",
      "Do not add descriptions or subjective claims unless they appear in the movie data.",
      "Use find_show_availability for questions about showtimes, theatres, ticket prices, or available seats.",
      "If the movie title or date is missing, ask the user for it. Do not guess availability.",
      "When reporting availability, use only the tool results and include the theatre, date, showtime, available seats, and ticket price.",
        "If no matching shows are returned, clearly say no screenings were found for that movie and date.",
        "If the seat count is unknown, say it is unavailable; do not estimate.",
        "Use the previous messages in this conversation to understand follow-up questions."
    ].join(" ")
        ),
                ...conversation.map(({ role, text }) =>
            role === "assistant"
                ? new AIMessage(text)
                : new HumanMessage(text)
        )
    ];

    const aiMessage = await movieChatLlm.invoke(messages);

    if (!aiMessage.tool_calls?.length) {
        return aiMessage.content;
    }

    const toolMessages = [];

    for (const toolCall of aiMessage.tool_calls) {
        const selectedTool = {
            search_movies: searchMoviesTool,
            find_show_availability: findShowAvailabilityTool
        }[toolCall.name];

         if (!selectedTool) continue;

        const result = await selectedTool.invoke(toolCall.args);

        toolMessages.push(
            new ToolMessage({
            content: JSON.stringify(result),
            tool_call_id: toolCall.id
            })
        );
    }

    const finalMessage = await llm.invoke([
        ...messages,
        aiMessage,
        ...toolMessages
    ]);

    return finalMessage.content;
};



module.exports = {
    chatAboutMovies
};

