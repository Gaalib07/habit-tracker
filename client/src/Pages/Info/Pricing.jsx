import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const Pricing = () => {
  return (
    <InfoPage
      title="Pricing"
      intro="HabitTracker is free to use. There is nothing to buy, and we never ask for a card."
    >
      <InfoCard title="Free: $0">
        <ul className="list-disc pl-5 space-y-2">
          <li>Add as many habits as you like</li>
          <li>Mark habits complete and build streaks</li>
          <li>See your progress on charts</li>
          <li>Browse the habits other people have added</li>
        </ul>
      </InfoCard>
      <InfoCard title="Paid plans">
        <p>
          Paid plans are not available. The plans on the home page are only
          ideas for the future, and you can&apos;t sign up for them.
        </p>
      </InfoCard>
      <InfoButton to="/signup">Create a free account</InfoButton>
    </InfoPage>
  );
};

export default Pricing;
