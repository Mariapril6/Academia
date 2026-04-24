const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>Academia keeps a record of your child's academics</h1>
        <p>
          Your child is doing well at his studies? Or, he is struggling with his
          scores? Keep a track of your child's progress and scores with
          Academia. Academia organizes your child's progress and shows bar
          charts and miscellaneous statistics to keep you updated with your
          child's results!
        </p>
        <div className="hero-btn">
          <button>Scores</button>
          <button className="secondary-btn">Statistics</button>
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/logo.png"></img>
      </div>
    </main>
  );
};
export default HeroSection;
