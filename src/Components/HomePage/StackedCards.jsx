import React from 'react'

const cards = [
  { id: "01", title: "Build", image: "/card1.png", heading1: "Identify Your", heading2: "Cybersecurity Skills", para: "Build a personalized, role-ready Skill Map in just 15 minutes. Designed for fresh graduates and experienced professionals alike. Start now." },
  { id: "02", title: "Validate", image: "/card2.png", heading1: "Validate to ", heading2: "Conquer", para: "Prove the accuracy and credibility of your cybersecurity skills with ease. Tackle targeted questions and scenario-based mini challenges to verify your experience and operational readiness" },
  { id: "03", title: "Grow", image: "/card3.png", heading1: "Unleash your", heading2: "Potential", para: "Use personalized recommendations and role-aligned learning paths to continuously strengthen your skill map and expand your cybersecurity capabilities." },
];

const StackedCards = () => {
  return (
    <>
      <section className="box1 rounded-t-[90px] py-20">
        <div className="max-w-4xl mx-auto space-y-8">

          {cards.map((card, i) => (
            <div
              key={card.id}
              className={`w-full flex justify-center items-center sticky top-32 bg-black border-4 border-[#323539] rounded-[10px] p-4 md:p-10 text-white shadow-xl ${i % 2 !== 0 ? "flex-row-reverse" : "flex-row"}`}
            >
              <div className="w-[40%]">
                <h3 className="text-[60px] md:text-[90px] lg:text-[100px] font-bold text-center">{card.id}</h3>
                <h2 className="text-[30px] md:text-[70px] lg:text-[80px] font-semibold text-center">{card.title}</h2>
              </div>
              <div className="w-[60%]">
                <img className="w-full mb-3" src={card.image} alt="" />
                <h2 className="text-[20px]">{card.heading1}</h2>
                <h2 className="text-[20px] font-bold">{card.heading2}</h2>
                <p className="text-[12px] mt-2 text-[#F9F9F9]">{card.para}</p>

              </div>
            </div>
          ))}

        </div>
      </section>
      <section>
        <div className="bulb relative py-28 text-center text-white">
          <div className="absolute  bg-fixed bg-cover opacity-30" />

          <div className="md:flex justify-center items-center gap-4">
            <h2 className="text-[30px] md:text-[33px] lg:text-[40px] font-bold">
              Join us on a journey to excellence
            </h2>

            <button className="bg-[#0000FF] hover:bg-blue-800 px-8 py-3 rounded-[5px] border-2 border-[#323539] mt-4 md:mt-0">
              Get Started →
            </button>
          </div>
        </div>
        <h1 className="text-center text-[30px] md:text-[40px] text-white py-3">Powered by IdeaTribe</h1>
      </section>
    </>
  );
}
export default StackedCards
