function Hero() {
  return (
    <section className="hero" id="home">
      <h2>Добро пожаловать на мой сайт</h2>

      <p>
        Этот сайт я создал с помощью React и Vite.
      </p>

      <button
        onClick={() => {
          document
            .getElementById("services")
            .scrollIntoView({ behavior: "smooth" });
        }}
      >
        Посмотрет
      </button>
    </section>
  );
}

export default Hero;