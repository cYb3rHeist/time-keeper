import React from "react";
import { View, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { MilestoneCard } from "@/components/MilestoneCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { EmptyState } from "@/components/EmptyState";
import { useMilestones } from "@/context/MilestoneContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { Spacing } from "@/constants/theme";

interface MilestoneListScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, "MilestoneList">;
}

export default function MilestoneListScreen({ navigation }: MilestoneListScreenProps) {
  const { milestones, deleteMilestone } = useMilestones();

  const handleAddPress = () => {
    navigation.navigate("AddEditMilestone", {});
  };

  const handleMilestonePress = (id: string) => {
    navigation.navigate("AddEditMilestone", { milestoneId: id });
  };

  return (
    <View style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        {milestones.length === 0 ? (
          <EmptyState />
        ) : (
          <View style={styles.listContainer}>
            {milestones.map((milestone) => (
              <MilestoneCard
                key={milestone.id}
                milestone={milestone}
                onPress={() => handleMilestonePress(milestone.id)}
                onDelete={() => deleteMilestone(milestone.id)}
              />
            ))}
          </View>
        )}
      </ScreenScrollView>
      <FloatingActionButton onPress={handleAddPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  listContainer: {
    paddingHorizontal: Spacing.lg,
  },
});
