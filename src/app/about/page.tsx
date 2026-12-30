import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Raleigh Slack studies Electrical and Computer Engineering at The Ohio State University, specializing in embedded systems.",
};

export default function About() {
  return (
    <div className="article pt-10 pb-14">
      <h1 className="text-[1.75rem] font-bold">About</h1>
      <p>
        I’m studying Electrical and Computer Engineering at The Ohio State University, specializing
        in embedded systems. I expect to graduate in May 2029.
      </p>
      <h2>Tools I use</h2>
      <ul>
        <li>Board design: Altium and KiCad</li>
        <li>Firmware: C and C++ on STM32 and ESP32, with FreeRTOS</li>
        <li>CAD: SolidWorks and Fusion 360</li>
        <li>Software: Python, Java, JavaScript, MATLAB, ROS 2 and Linux</li>
      </ul>
      <h2>Clubs</h2>
      <p>
        I’m the software lead for Terrestrial Robotics at OSU, which builds a Mars rover for the
        University Rover Challenge. Before that I was part of OSU’s AutoDrive Challenge II team.
      </p>
    </div>
  );
}
