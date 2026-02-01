import Banner from "./components/banner/Banner";

function App() {
  const data = {
    courses: [
      { title: "Design 3D", category: "Art and Design" },
      { title: "Interactive Social", category: "Social Knowledge" },
    ],

    tasks: [
      { subject: "Natural Science", date: "24 April 2024, 12:30" },
      { subject: "Basic Mathematics", date: "24 April 2024, 12:30" },
    ],

    scores: [
      { subject: "Art and Design", score: 85 },
      { subject: "English Lessons", score: 79 },
    ],

    assignments: [
      { subject: "Plant Research", status: "Science Lab" },
      { subject: "English", status: "Classroom" },
    ],
  };

  return <Banner data={data} />;
}

export default App;
