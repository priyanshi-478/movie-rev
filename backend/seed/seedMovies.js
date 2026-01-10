import mongoose from "mongoose";
import dotenv from "dotenv";
import Movie from "../models/Movie.js";

dotenv.config();

const movies = [
    {
      title: "The Shawshank Redemption",
      year: 1994,
      runtime: 142,
      genre: ["Drama", "Crime"],
      rating: 9.3,
      description: "Two imprisoned men bond over years, finding redemption.",
      poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg",
      director: "Frank Darabont",
      cast: ["Tim Robbins", "Morgan Freeman"]
    },
    {
      title: "The Dark Knight",
      year: 2008,
      runtime: 152,
      genre: ["Action", "Crime"],
      rating: 9.0,
      description: "Batman faces the Joker in Gotham City.",
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
      director: "Christopher Nolan",
      cast: ["Christian Bale", "Heath Ledger"]
    },
    {
      title: "Pulp Fiction",
      year: 1994,
      runtime: 154,
      genre: ["Crime", "Drama"],
      rating: 8.9,
      description: "Intertwined stories of crime and redemption.",
      poster: "https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KmuWnNsPp1.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
      director: "Quentin Tarantino",
      cast: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"]
    },
    {
      title: "Fight Club",
      year: 1999,
      runtime: 139,
      genre: ["Drama"],
      rating: 8.8,
      description: "An insomniac forms an underground fight club.",
      poster: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/rr7E0NoGKxvbkb89eR1GwfoYjpA.jpg",
      director: "David Fincher",
      cast: ["Brad Pitt", "Edward Norton"]
    },
    {
      title: "Inception",
      year: 2010,
      runtime: 148,
      genre: ["Action", "Sci-Fi"],
      rating: 8.8,
      description: "A thief enters dreams to steal secrets.",
      poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      director: "Christopher Nolan",
      cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"]
    },
    {
      title: "Interstellar",
      year: 2014,
      runtime: 169,
      genre: ["Sci-Fi", "Drama"],
      rating: 8.6,
      description: "Explorers travel through a wormhole to save humanity.",
      poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      director: "Christopher Nolan",
      cast: ["Matthew McConaughey", "Anne Hathaway"]
    },
    {
      title: "Jurassic World",
      year: 2015,
      runtime: 124,
      genre: ["Action", "Sci-Fi", "Adventure"],
      rating: 6.9,
      description: "A theme park's dinosaurs escape containment.",
      poster: "https://image.tmdb.org/t/p/w500/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/jd3FJ3xkZ5C0FzN0H9pN7W7L8w.jpg",
      director: "Colin Trevorrow",
      cast: ["Chris Pratt", "Bryce Dallas Howard"]
    },
    {
      title: "Call Me by Your Name",
      year: 2017,
      runtime: 132,
      genre: ["Romance", "Drama"],
      rating: 7.8,
      description: "A summer romance in Italy.",
      poster: "https://image.tmdb.org/t/p/w500/nPTjj6ZfBXXBwOhd7iUy6tyuKWt.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7C921eWK06n12c1miRXnYoEu5Yv.jpg",
      director: "Luca Guadagnino",
      cast: ["Timothée Chalamet", "Armie Hammer"]
    },
    {
      title: "Pride & Prejudice",
      year: 2005,
      runtime: 129,
      genre: ["Romance", "Drama"],
      rating: 7.8,
      description: "Love and class collide in Regency England.",
      poster: "https://image.tmdb.org/t/p/w500/9w0Vh9eizfBXrcomiaFWTIPdboo.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/nj1G8mIu7Z5f1OQ9kzWZyZ8X3ZB.jpg",
      director: "Joe Wright",
      cast: ["Keira Knightley", "Matthew Macfadyen"]
    },
    {
      title: "Us and Them",
      year: 2018,
      runtime: 120,
      genre: ["Romance", "Drama"],
      rating: 7.6,
      description: "A relationship shaped by time and choices.",
      poster: "https://image.tmdb.org/t/p/w500/jm7xZqFZ2cJZcY0KjRk3Dk1bA3p.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/5q8X8p9j5v9y0Zk6yK9L8Zz0v5.jpg",
      director: "Rene Liu",
      cast: ["Jing Boran", "Zhou Dongyu"]
    },
    {
      title: "Atonement",
      year: 2007,
      runtime: 123,
      genre: ["Drama", "Romance"],
      rating: 7.8,
      description: "A lie alters the lives of two lovers forever.",
      poster: "https://image.tmdb.org/t/p/w500/3bZ0Xz7yUaznYqZ4hEGtK5A7S7P.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7u5bZ4KZrH1kN4rZxJzG6V4rCw.jpg",
      director: "Joe Wright",
      cast: ["Keira Knightley", "James McAvoy"]
    },
    {
      title: "Me Before You",
      year: 2016,
      runtime: 110,
      genre: ["Romance", "Drama"],
      rating: 7.4,
      description: "A life-changing love story.",
      poster: "https://image.tmdb.org/t/p/w500/Ia3dzj5LnCj1ZBdlVeJrbKJQxG.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7x9WwQhNbp1DJrWl8z9R6qJx5eM.jpg",
      director: "Thea Sharrock",
      cast: ["Emilia Clarke", "Sam Claflin"]
    },
    {
      title: "The Hunger Games",
      year: 2012,
      runtime: 142,
      genre: ["Action", "Sci-Fi", "Adventure"],
      rating: 7.2,
      description: "A girl fights to survive in a dystopian future.",
      poster: "https://image.tmdb.org/t/p/w500/yXCbOiVDCxO71zI7cuwBRXdftq8.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/1ewwtjqAcwZ5abr2X7coGN0UwaI.jpg",
      director: "Gary Ross",
      cast: ["Jennifer Lawrence", "Josh Hutcherson"]
    },
    {
      title: "Mean Girls",
      year: 2004,
      runtime: 97,
      genre: ["Comedy"],
      rating: 7.1,
      description: "High school cliques and iconic drama.",
      poster: "https://image.tmdb.org/t/p/w500/alKvY5LuVcXraRBfi5UtVV8Ii6Y.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/5Pz9R6UOe0nJ5b7t7J1u9w5x9eG.jpg",
      director: "Mark Waters",
      cast: ["Lindsay Lohan", "Rachel McAdams"]
    },
    {
      title: "Harry Potter and the Sorcerer's Stone",
      year: 2001,
      runtime: 152,
      genre: ["Fantasy", "Adventure"],
      rating: 7.6,
      description: "A boy discovers he is a wizard.",
      poster: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/hziiv14OpD73u9gAak4XDDfBKa2.jpg",
      director: "Chris Columbus",
      cast: ["Daniel Radcliffe", "Emma Watson"]
    },
    {
      title: "The Conjuring",
      year: 2013,
      runtime: 112,
      genre: ["Horror", "Thriller"],
      rating: 7.5,
      description: "Paranormal investigators confront a dark presence.",
      poster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/9O7gLzmreU0nGkIB6K3BsJbzvNv.jpg",
      director: "James Wan",
      cast: ["Vera Farmiga", "Patrick Wilson"]
    },
    {
      title: "The Maze Runner",
      year: 2014,
      runtime: 113,
      genre: ["Action", "Sci-Fi", "Mystery"],
      rating: 6.8,
      description: "Teens trapped in a deadly maze.",
      poster: "https://image.tmdb.org/t/p/w500/ode14q7WtDugFDp78fo9lCsmay9.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7Gx8YkPp9J5Y8z9E2G7LZ5Kp9Xw.jpg",
      director: "Wes Ball",
      cast: ["Dylan O'Brien", "Kaya Scodelario"]
    },
    {
      title: "Kill Bill: Vol. 1",
      year: 2003,
      runtime: 111,
      genre: ["Action", "Thriller"],
      rating: 8.1,
      description: "A former assassin seeks revenge.",
      poster: "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/9l2tG9nYyY0P5KzN7k5Y9E6x6FZ.jpg",
      director: "Quentin Tarantino",
      cast: ["Uma Thurman", "Lucy Liu"]
    },
    {
      title: "Divergent",
      year: 2014,
      runtime: 139,
      genre: ["Action", "Sci-Fi"],
      rating: 6.6,
      description: "A girl defies a rigid dystopian system.",
      poster: "https://image.tmdb.org/t/p/w500/pyKfcC3zhoXeQD0Gk3y1xw3f5QG.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/6kJf1b7dZyFzX7PpX2v8ZpGZ9G.jpg",
      director: "Neil Burger",
      cast: ["Shailene Woodley", "Theo James"]
    },
    {
      title: "Mr. & Mrs. Smith",
      year: 2005,
      runtime: 120,
      genre: ["Action", "Romance", "Comedy"],
      rating: 6.5,
      description: "A married couple are secret assassins.",
      poster: "https://image.tmdb.org/t/p/w500/wzIO3ytxeSNt1wRpXLIdkNbGoDm.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/jyJ7Jp5Z9k2FZ0R6k5E6z7P8K0Y.jpg",
      director: "Doug Liman",
      cast: ["Brad Pitt", "Angelina Jolie"]
    },
    {
      title: "Salt",
      year: 2010,
      runtime: 100,
      genre: ["Action", "Thriller"],
      rating: 6.4,
      description: "A CIA agent accused of espionage goes on the run.",
      poster: "https://image.tmdb.org/t/p/w500/956xMjH4sPoqIMMKsEEr7P7OrnN.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/cVZrZz3C4P4sN0ZJ5v6D6p7N8H.jpg",
      director: "Phillip Noyce",
      cast: ["Angelina Jolie", "Liev Schreiber"]
    },
    {
      title: "Miss Peregrine's Home for Peculiar Children",
      year: 2016,
      runtime: 127,
      genre: ["Fantasy", "Adventure"],
      rating: 6.7,
      description: "A boy discovers a magical orphanage.",
      poster: "https://image.tmdb.org/t/p/w500/AvekzUdI8HZn8vtz6f6V5YkXyH6.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/o2d6XkLzJ6G0qj6Z5XqvG6N0pJ.jpg",
      director: "Tim Burton",
      cast: ["Eva Green", "Asa Butterfield"]
    }
  ];
  

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Movie.deleteMany();
  await Movie.insertMany(movies);
  console.log("Database seeded");
  process.exit();
};

seedDB();
