import React from "react";
import CountUp from "react-countup";

const Counter = () => {
  const counters = [
    { count: 250, text: "Active Members", suffix: "+" },
    { count: 35, text: "Events Organized", suffix: "+" },
    { count: 12, text: "Awarded Members", suffix: "" },
    { count: 5, text: "Active Committees", suffix: "" },
  ];

  return (
    <section className="counter-three">
      <div className="auto-container">
        <div className="inner-container">
          <div className="row clearfix">
            {counters.map((item, index) => (
              <div
                className="counter-three_block col-lg-3 col-md-6 col-sm-12"
                key={index}
              >
                <div className="counter-three_inner">
                  <div className="counter-three_counter">
                    <CountUp
                      end={item.count}
                      duration={2.5}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                    {item.suffix}
                  </div>
                  <div className="counter-three_text">{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;
