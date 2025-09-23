import { Button } from "@/components/ui/Button";
import { useAttackHistoryStore } from "@/store/useAttackHistoryStore";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import StarRating from "react-native-star-rating-widget";

interface FeedbackComponentProps {
  techniqueId: string;
  onComplete: () => void;
  onUpdate?: (data: any) => void;
}

export const FeedbackComponent: React.FC<FeedbackComponentProps> = ({
  techniqueId,
  onComplete,
  onUpdate,
}) => {
  const { updateFeedback } = useAttackHistoryStore();
  const [feedbackRating, setFeedbackRating] = React.useState(0);

  const handleSubmit = () => {
    console.log("[FeedbackComponent] submitting feedback", {
      techniqueId,
      feedbackRating,
    });

    if (feedbackRating > 0) {
      updateFeedback(techniqueId, Number(feedbackRating));
      console.log("[FeedbackComponent] feedback updated in store");
      onUpdate?.({ rating: feedbackRating });
    }

    onComplete();
  };


  const handleSkip = () => {
    console.log("[FeedbackComponent] feedback skipped", { techniqueId });
    onComplete();
  };

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 20,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          color: "#111827",
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        Как сильно вам помог этот протокол?
      </Text>

      <StarRating
        rating={feedbackRating}
        onChange={setFeedbackRating}
        starSize={40}
        color="#F59E0B"
        emptyColor="#D1D5DB"
        style={{ marginBottom: 20 }}
      />

      <Button
        variant="primary"
        size="md"
        onClick={handleSubmit}
        disabled={feedbackRating === 0}
      >
        Отправить
      </Button>

      <TouchableOpacity onPress={handleSkip} style={{ marginTop: 12 }}>
        <Text style={{ color: "#6B7280", fontSize: 14 }}>Пропустить</Text>
      </TouchableOpacity>
    </View>
  );
};