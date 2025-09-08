"use client";
import Image from "next/image";
import { useState } from "react";
export default function Home() {
  const [index, setIndex] = useState(1);
  const [incIndex, setIncIndex] = useState(1);
  const [incIncIndex, setIncIncIndex] = useState(1);
  function increase() {
    setIndex(index + incIndex);
  }
  const decrease = () => {
    setIndex(index - incIndex);
  };
  const addIncrementation = () => {
    setIncIndex(incIndex + incIncIndex);
  };
  function decreaseIncrementation() {
    setIncIndex(incIndex - incIncIndex);
  }
  function increaseIncOfInc() {
    setIncIncIndex(incIncIndex + 1);
  }
  const decreaseIncOfInc = () => {
    setIncIncIndex(incIncIndex - 1);
  };
  return (
    <div className="p-10 flex gap-4 flex-col inline-block">
      <p className="bg-[violet] p-2 rounded-[6px] cursor-pointer inline">
        Counter: {index}
      </p>

      <div className=" flex gap-4">
        <button
          onClick={increase}
          className="bg-amber-500 p-2 rounded-[6px] cursor-pointer"
        >
          Click here to increment by: {incIndex}
        </button>
        <button
          onClick={decrease}
          className="bg-amber-500 p-2 rounded-[6px] cursor-pointer"
        >
          Click here to decrement by: {incIndex}
        </button>

        <button
          className="bg-[pink] p-2 rounded-[6px] cursor-pointer"
          onClick={addIncrementation}
        >
          increase incrementation by: {incIncIndex}
        </button>
        <button
          className="bg-[pink] p-2 rounded-[6px] cursor-pointer"
          onClick={decreaseIncrementation}
        >
          decrease decrementation by : {incIncIndex}
        </button>
        <button
          className="bg-[pink] p-2 rounded-[6px] cursor-pointer"
          onClick={increaseIncOfInc}
        >
          increase incrementation of incrementation
        </button>
        <button
          className="bg-[pink] p-2 rounded-[6px] cursor-pointer"
          onClick={decreaseIncOfInc}
        >
          decrease incrementation of incrementation
        </button>
      </div>
    </div>
  );
}
