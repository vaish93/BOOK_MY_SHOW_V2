import { useEffect, useState } from "react";
import useHttp from "../hooks/useHttp";
import { sendChatMessage } from "../lib/apis";
import "./Chatbot.css";

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const { data: chatResult, isLoading, error, sendRequest } = useHttp(sendChatMessage);

    useEffect(() => {
        if (chatResult?.answer) {
            setMessages((current) => [
                ...current,
                { role: "assistant", text: chatResult.answer }
            ]);
        }
    }, [chatResult]);


    const handleSubmit = async (event) => {
        event.preventDefault();

        const message = input.trim();
        if (!message || isLoading) return;

        const conversation = [
            ...messages,
            { role: "user", text: message }
        ];

        setMessages(conversation);
        setInput("");
        sendRequest(conversation);

    };

    return (
        <>
            {isOpen ? (
                <section className="chatbot" aria-label="Movie assistant">
                    <div className="chatbot-header">
                        <h2>Movie assistant</h2>
                        <button
                            type="button"
                            className="chatbot-close"
                            onClick={() => {
                                setIsOpen(false);
                                setMessages([]);
                            }}
                            aria-label="Close chat"
                        >
                            ×
                        </button>
                    </div>

                    <div className="chatbot-messages" aria-live="polite">
                        {messages.map((item, index) => (
                            <p className={`chatbot-message ${item.role}`} key={index}>
                                <strong>
                                    {item.role === "user" ? "You" : "Assistant"}:
                                </strong>{" "}
                                {item.text}
                            </p>
                        ))}
                        {isLoading && <p>Thinking…</p>}
                        {error && <p role="alert">{error}</p>}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <input
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask about movies..."
                            aria-label="Message for the movie assistant"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                        >
                            Send
                        </button>
                    </form>
                </section>
            ) : (
                <button
                    type="button"
                    className="chatbot-launcher"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open movie assistant"
                >
                    💬
                </button>
            )}
        </>
    );
};

export default Chatbot;