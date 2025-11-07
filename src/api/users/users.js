export const fetchUsers = async () => {

  return [
    {
      id: 1,
      username: "user1",
      firstName: "James",
      lastName: "Wilson",
      email: "james.wilson@example.com",
      joinDate: "2023-01-15",
      status: "active",
      purchasedBooks: [
        { id: 101, title: "The Mystery of the Lost Key", purchaseDate: "2023-03-20" },
        { id: 102, title: "Beyond the Stars", purchaseDate: "2023-05-12" },
      ],
      comments: [
        { id: 201, bookTitle: "The Mystery of the Lost Key", content: "Great book with an intriguing plot!", date: "2023-04-05" },
        { id: 202, bookTitle: "Beyond the Stars", content: "Fascinating sci-fi concepts, but the ending was predictable.", date: "2023-06-18" },
      ],
    },
    {
      id: 2,
      username: "user2",
      firstName: "Emma",
      lastName: "Johnson",
      email: "emma.johnson@example.com",
      joinDate: "2023-02-20",
      status: "active",
      purchasedBooks: [
        { id: 103, title: "The Art of Cooking", purchaseDate: "2023-04-10" },
      ],
      comments: [
        { id: 203, bookTitle: "The Art of Cooking", content: "The recipes are easy to follow and delicious!", date: "2023-05-22" },
      ],
    },
    {
      id: 3,
      username: "user3",
      firstName: "Michael",
      lastName: "Brown",
      email: "michael.brown@example.com",
      joinDate: "2023-03-10",
      status: "stopped",
      purchasedBooks: [
        { id: 104, title: "Historical Events of the 20th Century", purchaseDate: "2023-05-15" },
        { id: 105, title: "Programming Fundamentals", purchaseDate: "2023-07-20" },
      ],
      comments: [
        { id: 204, bookTitle: "Historical Events of the 20th Century", content: "Very informative and well-researched.", date: "2023-06-10" },
        { id: 205, bookTitle: "Programming Fundamentals", content: "Great for beginners, but lacks advanced topics.", date: "2023-08-05" },
      ],
    },
    {
      id: 4,
      username: "user4",
      firstName: "Sophia",
      lastName: "Davis",
      email: "sophia.davis@example.com",
      joinDate: "2023-04-05",
      status: "active",
      purchasedBooks: [
        { id: 106, title: "Beyond the Stars", purchaseDate: "2023-06-12" },
        { id: 107, title: "The Mystery of the Lost Key", purchaseDate: "2023-08-18" },
      ],
      comments: [
        { id: 206, bookTitle: "Beyond the Stars", content: "Mind-blowing concepts and vivid descriptions!", date: "2023-07-15" },
      ],
    },
    {
      id: 5,
      username: "user5",
      firstName: "William",
      lastName: "Miller",
      email: "william.miller@example.com",
      joinDate: "2023-05-12",
      status: "active",
      purchasedBooks: [
        { id: 108, title: "Programming Fundamentals", purchaseDate: "2023-07-25" },
      ],
      comments: [
        { id: 207, bookTitle: "Programming Fundamentals", content: "Comprehensive guide with practical examples.", date: "2023-08-30" },
      ],
    },
  ];
};