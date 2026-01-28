import aboutBg from "../assets/about.jpg";

const About = () => {
  return (
    <div style={{
      backgroundImage: `url(${aboutBg})`,
      minHeight: "100vh",
      backgroundSize: "cover",
      color: "#fff",
      padding: "50px"
    }}>
      <h1>About Us</h1>
      <p>We are a company dedicated to providing the best solutions for our clients. Our mission is innovation and excellence.</p>
    </div>
  );
};

export default About;
