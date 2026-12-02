import Lab1 from "./components/Lab1";

const studentProfile = {
  avatar: "/Images/smile.png",
  fullName: "Bui Hoang Phuc",
  studentId: "HE191152",
  className: "BL5_FER202",
  subject: "FER202",
  hobbies: ["music", "pickleball", "coding"],
  isOnline: true,
};

const friends = [
  {
    id: 1,
    name: "Nguyen Minh Anh",
    age: 20,
    address: "Ha Noi",
    isFollowing: false,
  },
  {
    id: 2,
    name: "Tran Hoang Nam",
    age: 21,
    address: "Hai Phong",
    isFollowing: true,
  },
  {
    id: 3,
    name: "Le Thu Ha",
    age: 19,
    address: "Da Nang",
    isFollowing: false,
  },
  {
    id: 4,
    name: "Pham Duc Long",
    age: 22,
    address: "Hai Phong",
    isFollowing: true,
  },
  {
    id: 5,
    name: "Hoang Ngoc Mai",
    age: 20,
    address: "Can Tho",
    isFollowing: false,
  },
];

function App() {
  return (
    <Lab1
      studentProfile={studentProfile}
      friends={friends}
    />
  );
}

export default App;