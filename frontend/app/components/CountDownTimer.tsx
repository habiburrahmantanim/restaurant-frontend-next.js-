"use client";

import React from "react";
import Countdown from "react-countdown";

const endingTime = new Date("2025-12-25");

const CountDownTimer = () => {
  return (
    <div className="font-bold text-5xl text-yellow-300">
      <Countdown date={endingTime} />
    </div>
  );
};

export default CountDownTimer;
