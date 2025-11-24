import React from "react";
import { View, StyleSheet, Switch } from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography, Shadows, Colors } from "@/constants/theme";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = React.useState(colorScheme === "dark");

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.secondaryText }]}>
            Appearance
          </ThemedText>
          <View
            style={[
              styles.settingCard,
              { backgroundColor: theme.backgroundDefault },
              Shadows.card,
            ]}
          >
            <ThemedText style={[styles.settingLabel, { color: theme.text }]}>
              Dark Mode
            </ThemedText>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: theme.secondaryText, true: Colors.light.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.secondaryText }]}>
            About
          </ThemedText>
          <View
            style={[
              styles.settingCard,
              { backgroundColor: theme.backgroundDefault },
              Shadows.card,
            ]}
          >
            <ThemedText style={[styles.settingLabel, { color: theme.text }]}>
              Version
            </ThemedText>
            <ThemedText style={[styles.settingValue, { color: theme.secondaryText }]}>
              1.0.0
            </ThemedText>
          </View>
          <View
            style={[
              styles.settingCard,
              { backgroundColor: theme.backgroundDefault },
              Shadows.card,
            ]}
          >
            <View style={styles.infoContainer}>
              <ThemedText style={[styles.settingLabel, { color: theme.text }]}>
                Milestones
              </ThemedText>
              <ThemedText
                style={[styles.description, { color: theme.secondaryText }]}
              >
                Track elapsed time from your important milestones with real-time precision.
              </ThemedText>
            </View>
          </View>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    ...Typography.small,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: Spacing.md,
  },
  settingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  settingLabel: {
    ...Typography.body,
    fontWeight: "500",
  },
  settingValue: {
    ...Typography.body,
  },
  infoContainer: {
    flex: 1,
  },
  description: {
    ...Typography.small,
    marginTop: Spacing.xs,
  },
});
