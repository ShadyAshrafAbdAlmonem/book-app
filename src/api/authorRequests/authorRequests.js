
export const fetchAuthorRequests = async () => {

  return [
    {
      id: 1,
      authorName: "John Smith",
      email: "john.smith@example.com",
      phoneNumber: "+1 (555) 123-4567",
      bookName: "The Mystery of the Lost Key",
      bookType: "Mystery",
      pageCount: 320,
      description:
        "A thrilling mystery novel that follows detective Sarah as she uncovers the secrets behind a series of mysterious disappearances in a small coastal town.",
      fileUrl: "/files/the-mystery-of-the-lost-key.pdf",
    },
    {
      id: 2,
      authorName: "Emily Johnson",
      email: "emily.johnson@example.com",
      phoneNumber: "+1 (555) 987-6543",
      bookName: "Beyond the Stars",
      bookType: "Science Fiction",
      pageCount: 450,
      description:
        "An epic space adventure that explores the boundaries of human exploration and the mysteries of the universe.",
      fileUrl: "/files/beyond-the-stars.pdf",
    },
    {
      id: 3,
      authorName: "Michael Williams",
      email: "michael.williams@example.com",
      phoneNumber: "+1 (555) 456-7890",
      bookName: "The Art of Cooking",
      bookType: "Cookbook",
      pageCount: 280,
      description:
        "A comprehensive guide to culinary arts featuring recipes from around the world and techniques for both beginners and professional chefs.",
      fileUrl: "/files/the-art-of-cooking.pdf",
    },
  ];
};