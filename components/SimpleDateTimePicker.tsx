import React, { useState } from "react";
import { View, StyleSheet, Pressable, Modal, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography, Shadows, Colors } from "@/constants/theme";

interface SimpleDateTimePickerProps {
  date: Date;
  onDateChange: (date: Date) => void;
  label: string;
  icon: "calendar" | "clock";
  mode: "date" | "time";
}

export function SimpleDateTimePicker({
  date,
  onDateChange,
  label,
  icon,
  mode,
}: SimpleDateTimePickerProps) {
  const { theme } = useTheme();
  const [showModal, setShowModal] = useState(false);
  const [tempDate, setTempDate] = useState(date);

  const formatDisplay = () => {
    if (mode === "date") {
      return date.toLocaleDateString();
    }
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleOpenModal = () => {
    setTempDate(date);
    setShowModal(true);
  };

  const handleSave = () => {
    onDateChange(tempDate);
    setShowModal(false);
  };

  const handleCancel = () => {
    setTempDate(date);
    setShowModal(false);
  };

  const updateDatePart = (part: "year" | "month" | "day", value: string) => {
    const num = parseInt(value) || 0;
    const newDate = new Date(tempDate);
    if (part === "year") newDate.setFullYear(num);
    if (part === "month") newDate.setMonth(num - 1);
    if (part === "day") newDate.setDate(num);
    setTempDate(newDate);
  };

  const updateTimePart = (part: "hour" | "minute", value: string) => {
    const num = parseInt(value) || 0;
    const newDate = new Date(tempDate);
    if (part === "hour") newDate.setHours(num);
    if (part === "minute") newDate.setMinutes(num);
    setTempDate(newDate);
  };

  return (
    <>
      <View style={styles.section}>
        <ThemedText style={[styles.label, { color: theme.secondaryText }]}>
          {label}
        </ThemedText>
        <Pressable
          onPress={handleOpenModal}
          style={[
            styles.dateButton,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.secondaryText,
            },
          ]}
        >
          <Feather name={icon} size={20} color={theme.secondaryText} />
          <ThemedText style={[styles.dateText, { color: theme.text }]}>
            {formatDisplay()}
          </ThemedText>
        </Pressable>
      </View>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCancel}>
          <Pressable
            style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}
            onPress={(e) => e.stopPropagation()}
          >
            <ThemedText style={[styles.modalTitle, { color: theme.text }]}>
              {mode === "date" ? "Select Date" : "Select Time"}
            </ThemedText>

            {mode === "date" ? (
              <View style={styles.pickerContainer}>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.inputLabel, { color: theme.secondaryText }]}>
                    Year
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      {
                        backgroundColor: theme.backgroundSecondary,
                        color: theme.text,
                      },
                    ]}
                    value={tempDate.getFullYear().toString()}
                    onChangeText={(v) => updateDatePart("year", v)}
                    keyboardType="numeric"
                    maxLength={4}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.inputLabel, { color: theme.secondaryText }]}>
                    Month
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      {
                        backgroundColor: theme.backgroundSecondary,
                        color: theme.text,
                      },
                    ]}
                    value={(tempDate.getMonth() + 1).toString()}
                    onChangeText={(v) => updateDatePart("month", v)}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.inputLabel, { color: theme.secondaryText }]}>
                    Day
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      {
                        backgroundColor: theme.backgroundSecondary,
                        color: theme.text,
                      },
                    ]}
                    value={tempDate.getDate().toString()}
                    onChangeText={(v) => updateDatePart("day", v)}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.pickerContainer}>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.inputLabel, { color: theme.secondaryText }]}>
                    Hour
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      {
                        backgroundColor: theme.backgroundSecondary,
                        color: theme.text,
                      },
                    ]}
                    value={tempDate.getHours().toString()}
                    onChangeText={(v) => updateTimePart("hour", v)}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.inputLabel, { color: theme.secondaryText }]}>
                    Minute
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      {
                        backgroundColor: theme.backgroundSecondary,
                        color: theme.text,
                      },
                    ]}
                    value={tempDate.getMinutes().toString()}
                    onChangeText={(v) => updateTimePart("minute", v)}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                </View>
              </View>
            )}

            <View style={styles.buttonContainer}>
              <Pressable
                onPress={handleCancel}
                style={[styles.button, { backgroundColor: theme.backgroundSecondary }]}
              >
                <ThemedText style={[styles.buttonText, { color: theme.text }]}>
                  Cancel
                </ThemedText>
              </Pressable>
              <Pressable
                onPress={handleSave}
                style={[styles.button, { backgroundColor: Colors.light.primary }]}
              >
                <ThemedText style={[styles.buttonText, { color: "#FFFFFF" }]}>
                  Done
                </ThemedText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    ...Typography.small,
    fontWeight: "600",
    marginBottom: Spacing.sm,
    textTransform: "uppercase",
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    minHeight: Spacing.inputHeight,
  },
  dateText: {
    ...Typography.body,
    marginLeft: Spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
    ...Shadows.fab,
  },
  modalTitle: {
    ...Typography.h4,
    marginBottom: Spacing.xl,
    textAlign: "center",
  },
  pickerContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Spacing.xl,
  },
  inputGroup: {
    alignItems: "center",
  },
  inputLabel: {
    ...Typography.small,
    marginBottom: Spacing.sm,
  },
  pickerInput: {
    ...Typography.body,
    textAlign: "center",
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minWidth: 70,
    minHeight: 40,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  button: {
    flex: 1,
    borderRadius: BorderRadius.xs,
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  buttonText: {
    ...Typography.body,
    fontWeight: "600",
  },
});
