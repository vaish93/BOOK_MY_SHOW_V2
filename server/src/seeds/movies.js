const AppDataSource = require('../data-source');
const Movie = require('../models/Movie')


 const movies = [
  {
    title: 'Ramayana',
    rating: 9.2,
    upvotes: 559000,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4yLzEwICA1NTlLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00451914-guxtbqpqlr-portrait.jpg',
    genres: ['Action', 'Adventure', 'Drama'],
    cast: [
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/ranbir-kapoor-2817-1796187558.jpg',
        name: 'Ranbir Kapoor'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/yash-2537-1649749519.jpg',
        name: 'Yash'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/sai-pallavi-1065111-1738142313.jpg',
        name: 'Sai Pallavi'
      },
    ],
  },
  {
    title: 'Scene',
    rating: 9.0,
    upvotes: 198000,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS8xMCAgMTk4SysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00516631-avrwcqgkrv-portrait.jpg',
    genres: ['Action', 'Comedy', 'Drama'],
    cast: [
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/suriya-sivakumar-3823-1689655189.jpg',
        name: 'Surya Sivakumar'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/nazriya-nazim-34097-24-03-2017-12-54-07.jpg',
        name: 'Nazriya Nazim'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/anandaraj-7573-24-03-2017-17-39-06.jpg',
        name: 'Anandaraj'
      },
    ],
  },
  {
    title: 'Thiruvilaiyadal',
    rating: 8.0,
    upvotes: 130,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC8xMCAgMTMwKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end:l-image,i-discovery-catalog@@icons@@re-release-tag.png,lx-N6,t-false,lfo-top_right,w-180,l-end/et00526406-tlwcdcudbc-portrait.jpg',
    genres: ['Mythological', 'Drama'],
    cast: [
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/t.-s.-balaiah-iein009469-24-03-2017-14-09-59.jpg',
        name: 'T.S Balaiah'
      },
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/thiruvilaiyadal/ET00526406#',
        name: 'Radhakrishnan M'
      },
    ],
  },
  {
    title: 'Hello Kadhal',
    rating: 8.4,
    upvotes: 31200,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTYuNksrIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00522212-cpxdemqkrb-portrait.jpg',
    genres: ['Love', 'Adventure', 'Sci-Fi'],
    cast: [
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/arya-11987-18-09-2017-03-39-59.jpg',
        name: 'Arya'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/nikhila-vimal-1057578-1681902934.jpg',
        name: 'Nikhila Vimal'
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/kaali-venkat-1046320-1783860029.jpg',
        name: 'Kaali Venkat',
        
      },
    ],
  },
  {
    title: 'John Doe',
    rating: 8.6,
    upvotes: 4600,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC42LzEwICA0LjZLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00525702-myeuqlgbcq-portrait.jpg',
    genres: ['Crime', 'Psychological', 'Thriller'],
    cast: [
      {
        profilePicture: 'https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/arjun-das-2010453-17-11-2020-01-15-26.jpg',
        name: 'Arjun Das',
      },
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/john-doe/ET00525702#',
        name: 'Sara',
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/sanchana-natarajan-1268901-1794051986.jpg',
        name: 'Sanchana',
      },
    ],
  },
  {
    title: 'Cosmic Samson',
    rating: 8.3,
    upvotes: 5400,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4zLzEwICA1LjRLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00525197-thkyvuenyk-portrait.jpg',
    genres: ['Action', 'Fantasy'],
    cast: [
      {
        profilePicture: 'https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/sandeep-pradeep-2032271-1793816723.jpg',
        name: 'Sandeep Pradeep',
      },
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/cosmic-samson/ET00525197#',
        name: 'Anuraj OB',
      },
      {
        profilePicture: 'https://in.bmscdn.com/iedb/artist/images/website/poster/large/miya-george-1056911-1786171375.jpg',
        name: 'Miya George'
      },
    ],
  },
  {
    title: 'Wildwood',
    rating: 9.3,
    upvotes: 2800,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4zLzEwICAyLjhLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00516584-gwlwpdcaus-portrait.jpg',
    genres: ['Adventure', 'Animation', 'Fantasy'],
    cast: [
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/wildwood/ET00516584#',
        name: 'Jacob Tremblay'
      },
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/wildwood/ET00516584#',
        name: 'Carey Mulligan'
      },
    ],
  },
  {
    title: 'You Can See Everything',
    rating: 8.7,
    upvotes: 1600,
    posterUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC43LzEwICAxLjZLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00526232-fpvfxcjcdj-portrait.jpg',
    genres: ['Crime', 'Documentary'],
    cast: [
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/wildwood/ET00516584#',
        name: 'Jacob Tremblay'
      },
      {
        profilePicture: 'https://in.bookmyshow.com/movies/chennai/wildwood/ET00516584#',
        name: 'Carey Mulligan'
      },
    ],
  },
];

async function main(){
    await AppDataSource.connect()
    await Movie.deleteMany({});

    await Movie.insertMany(movies);
    console.log("Movies seeded successfully")
    await AppDataSource.disconnect();
}

main();


