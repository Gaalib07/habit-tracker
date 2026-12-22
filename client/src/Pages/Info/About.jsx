import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const About = () => {
  return (
    <InfoPage
      title="About Us"
      intro="HabitTracker is a simple web app for building daily habits, one day at a time."
    >
      <InfoCard title="What it does">
        <p>
          You add the habits you want to build and mark them complete each day.
          The app counts your streak and shows your progress on charts, so you
          can see how consistent you have been.
        </p>
      </InfoCard>
      <InfoCard title="Who makes it">
        <p>
          HabitTracker is a personal project built by AA Gaalib with React,
          Express and MongoDB. The code is public, so you can see exactly how it
          works.
        </p>
        <p>
          <a
            href="https://github.com/Gaalib07/habit-tracker"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-green-700 underline"
          >
            View the code on GitHub
          </a>
        </p>
      </InfoCard>
      <InfoButton to="/how-it-works">See how it works</InfoButton>
    </InfoPage>
  );
};

export default About;
