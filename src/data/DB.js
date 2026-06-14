const teachers = [
  {
    teacherImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
    name: "John Doe",
    subject: "Mathematics",
    experience: "10 years",
  },
  {
    teacherImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6yytxc15LLLTdRd0VoTe1YgsxMY0Qx3ESNw&s",
    name: "Maria Lee",
    subject: "Web Design",
    experience: "8 years",
  },
  {
    teacherImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoxMUc_2D0YRzfmsaVQb5aE3pfTFXRowyngA&s",
    name: "Ethan Harris",
    subject: "Data Science",
    experience: "12 years",
  },
];

const courses = [
  {
    id: 1,
    courseImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s",
    courseName: "Introduction to React",
    instructorName: "John Doe",
    duration: "8 weeks",
    price: "99.99",
  },
  {
    id: 2,
    courseImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4O4atBWXNKF7B_iscIc9-8dUhRpo3RodPkg&s",
    courseName: "UI & UX Design",
    instructorName: "Maria Lee",
    duration: "6 weeks",
    price: "120.00",
  },
  {
    id: 3,
    courseImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Ji69HYeNqt2YPsYqeR_61Vzx3YcQpVT8cg&s",
    courseName: "Data Structures",
    instructorName: "Ethan Harris",
    duration: "10 weeks",
    price: "140.00",
  },
];

const studentTasks = [
  {
    id: 1,
    title: "Review React hooks notes",
    completed: true,
  },
  {
    id: 2,
    title: "Complete course quiz",
    completed: false,
  },
  {
    id: 3,
    title: "Submit assignment draft",
    completed: false,
  },
];

const contactInfo = [
  {
    name: "Office Support",
    email: "support@unicourses.com",
    phone: "+1 (555) 123-4567",
    address: "123 Learning Lane, Knowledge City",
  },
];

export { teachers, courses, contactInfo, studentTasks };
