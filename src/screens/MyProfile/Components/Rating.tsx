import { feedbacks } from "@data/feedbacks";
import Comments from "@screens/SellarDetailPage/Components/Comments";
import VerifiedRating from "@screens/SellarDetailPage/Components/VerifiedRating/VerifiedRating";

const Rating = () => {
  return (
    <div>
      <div className="">
        <VerifiedRating
          rating={4.5}
          totalReviews={3567}
          breakdown={[
            { stars: 5, percentage: 83 },
            { stars: 4, percentage: 6 },
            { stars: 3, percentage: 42 },
            { stars: 2, percentage: 50 },
            { stars: 1, percentage: 1 },
          ]}
          reviews={[
            {
              id: 1,
              name: "Lightworks",
              isPro: true,
              isVerified: true,
              stars: 4,
              reviewCount: 32,
            },
            {
              id: 2,
              name: "Theresa Webb",
              avatar: "/images/user1.jpg",
              isPro: true,
              isVerified: true,
              stars: 4,
              reviewCount: 32,
            },
          ]}
        />
      </div>
      <Comments
        feedbacks={feedbacks}
        title="General Comments by Sellers"
        showCommonButton={false}
      />
    </div>
  );
};

export default Rating;
