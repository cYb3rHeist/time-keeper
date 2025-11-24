import React, { useEffect, useState } from "react";
import { View, StyleSheet, Pressable, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "./ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Typography, Fonts } from "@/constants/theme";
import { Milestone } from "@/context/MilestoneContext";

interface MilestoneCardProps {
  milestone: Milestone;
  onPress: () => void;
  onDelete: () => void;
}

interface TimeElapsed {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

function calculateElapsed(milestoneDate: Date): TimeElapsed {
  const now = new Date();
  const diff = now.getTime() - milestoneDate.getTime();

  const totalSeconds = Math.floor(diff / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = Math.floor((totalDays % 365) % 30);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;
  const milliseconds = diff % 1000;

  return { years, months, days, hours, minutes, seconds, milliseconds };
}

function formatNumber(num: number, digits: number = 2): string {
  return num.toString().padStart(digits, "0");
}

export function MilestoneCard({ milestone, onPress, onDelete }: MilestoneCardProps) {
  const { theme } = useTheme();
  const [elapsed, setElapsed] = useState<TimeElapsed>(calculateElapsed(milestone.date));
  const [pressAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(calculateElapsed(milestone.date));
    }, 100);

    return () => clearInterval(interval);
  }, [milestone.date]);

  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onDelete();
  };

  return (
    <Animated.View style={{ transform: [{ scale: pressAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.container, { backgroundColor: theme.backgroundDefault }, Shadows.card]}
      >
        <View style={styles.header}>
          <ThemedText style={[styles.title, { color: theme.text }]}>
            {milestone.title}
          </ThemedText>
          <Pressable onPress={handleDelete} hitSlop={8}>
            <Feather name="trash-2" size={20} color={theme.secondary} />
          </Pressable>
        </View>

        <View style={styles.countdownContainer}>
          <View style={styles.timeRow}>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.years)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                Y
              </ThemedText>
            </View>
            <ThemedText style={styles.separator}>:</ThemedText>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.months)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                M
              </ThemedText>
            </View>
            <ThemedText style={styles.separator}>:</ThemedText>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.days)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                D
              </ThemedText>
            </View>
            <ThemedText style={styles.separator}>:</ThemedText>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.hours)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                H
              </ThemedText>
            </View>
          </View>
          <View style={styles.timeRow}>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.minutes)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                M
              </ThemedText>
            </View>
            <ThemedText style={styles.separator}>:</ThemedText>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.seconds)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                S
              </ThemedText>
            </View>
            <ThemedText style={styles.separator}>:</ThemedText>
            <View style={styles.timeUnit}>
              <ThemedText style={[styles.timeValue, { fontFamily: Fonts.mono }]}>
                {formatNumber(elapsed.milliseconds, 3)}
              </ThemedText>
              <ThemedText style={[styles.timeLabel, { color: theme.secondaryText }]}>
                Ms
              </ThemedText>
            </View>
          </View>
        </View>

        <ThemedText style={[styles.dateText, { color: theme.secondaryText }]}>
          {milestone.date.toLocaleString()}
        </ThemedText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.milestoneTitle,
    flex: 1,
  },
  countdownContainer: {
    alignItems: "center",
    marginVertical: Spacing.lg,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    marginVertical: Spacing.xs,
  },
  timeUnit: {
    alignItems: "center",
    minWidth: 60,
  },
  timeValue: {
    ...Typography.countdown,
  },
  timeLabel: {
    ...Typography.timeLabel,
    textTransform: "uppercase",
    marginTop: Spacing.xs,
  },
  separator: {
    ...Typography.countdown,
    marginHorizontal: Spacing.xs,
    opacity: 0.5,
  },
  dateText: {
    ...Typography.small,
    textAlign: "center",
    marginTop: Spacing.sm,
  },
});
