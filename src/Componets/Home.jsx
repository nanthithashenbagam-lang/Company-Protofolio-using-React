import homeBg from "../assets/home1.jpg.jpg";

const Home = () => {
  return (
    <div style={{
      backgroundImage: `url(${homeBg})`,
      height: "100vh",
      backgroundSize: "cover",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "3rem"
    }}>
      Welcome to Our Company
    </div>
  );
};

export default Home;
