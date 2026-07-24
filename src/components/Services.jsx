const services = [
  {
    id: 1,
    title: "HTML",
    description: "Создание структуры сайта.",
  },
  {
    id: 2,
    title: "CSS",
    description: "Оформление и дизайн страницы.",
  },
  {
    id: 3,
    title: "React",
    description: "Создание компонентов для сайта.",
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <h2>Что я изучаю</h2>

      <div className="cards">
        {services.map((service) => (
          <div className="card" key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;