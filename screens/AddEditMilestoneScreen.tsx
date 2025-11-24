import React, { useState, useEffect } from "react";
import { View, StyleSheet, TextInput, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { SimpleDateTimePicker } from "@/components/SimpleDateTimePicker";
import { useMilestones } from "@/context/MilestoneContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";

interface AddEditMilestoneScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, "AddEditMilestone">;
  route: RouteProp<RootStackParamList, "AddEditMilestone">;
}

export default function AddEditMilestoneScreen({
  navigation,
  route,
}: AddEditMilestoneScreenProps) {
  const { theme } = useTheme();
  const { addMilestone, updateMilestone, getMilestone } = useMilestones();
  const { milestoneId } = route.params;

  const existingMilestone = milestoneId ? getMilestone(milestoneId) : undefined;

  const [title, setTitle] = useState(existingMilestone?.title || "");
  const [date, setDate] = useState(existingMilestone?.date || new Date());

  useEffect(() => {
    navigation.setOptions({
      headerTitle: milestoneId ? "Edit Milestone" : "Add Milestone",
      headerLeft: () => (
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <ThemedText style={{ color: theme.link, fontSize: 17 }}>Cancel</ThemedText>
        </Pressable>
      ),
      headerRight: () => (
        <Pressable
          onPress={handleSave}
          hitSlop={8}
          disabled={!title.trim()}
          style={{ opacity: title.trim() ? 1 : 0.5 }}
        >
          <ThemedText style={{ color: theme.link, fontSize: 17, fontWeight: "600" }}>
            Save
          </ThemedText>
        </Pressable>
      ),
    });
  }, [navigation, title, date, milestoneId]);

  const handleSave = () => {
    if (!title.trim()) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    if (milestoneId) {
      updateMilestone(milestoneId, title.trim(), date);
    } else {
      addMilestone(title.trim(), date);
    }

    navigation.goBack();
  };

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <View style={styles.section}>
          <ThemedText style={[styles.label, { color: theme.secondaryText }]}>
            Milestone Name
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundDefault,
                color: theme.text,
                borderColor: theme.secondaryText,
              },
            ]}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter milestone name"
            placeholderTextColor={theme.secondaryText}
            autoFocus={!milestoneId}
          />
        </View>

        <SimpleDateTimePicker
          date={date}
          onDateChange={setDate}
          label="Date"
          icon="calendar"
          mode="date"
        />

        <SimpleDateTimePicker
          date={date}
          onDateChange={setDate}
          label="Time"
          icon="clock"
          mode="time"
        />
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    ...Typography.small,
    fontWeight: "600",
    marginBottom: Spacing.sm,
    textTransform: "uppercase",
  },
  input: {
    ...Typography.body,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    minHeight: Spacing.inputHeight,
  },
});
