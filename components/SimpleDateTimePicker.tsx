import React, { useState, useRef } from "react";
import { View, StyleSheet, Pressable, Modal, TextInput, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "./ThemedText";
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
  const [isAM, setIsAM] = useState(date.getHours() < 12);

  const formatDisplay = () => {
    if (mode === "date") {
      return date.toLocaleDateString();
    }
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleOpenModal = () => {
    setTempDate(new Date(date));
    setIsAM(date.getHours() < 12);
    setShowModal(true);
  };

  const handleSave = () => {
    onDateChange(tempDate);
    setShowModal(false);
  };

  const handleCancel = () => {
    setTempDate(new Date(date));
    setShowModal(false);
  };

  const updateDatePart = (part: "year" | "month" | "day", value: string) => {
    const num = parseInt(value) || 0;
    const newDate = new Date(tempDate);
    if (part === "year") {
      const validYear = Math.max(1500, Math.min(2030, num));
      newDate.setFullYear(validYear);
    }
    if (part === "month") {
      const validMonth = Math.max(1, Math.min(12, num));
      newDate.setMonth(validMonth - 1);
    }
    if (part === "day") {
      const validDay = Math.max(1, Math.min(31, num));
      newDate.setDate(validDay);
    }
    setTempDate(newDate);
  };

  const updateTimePart = (part: "hour" | "minute", value: string) => {
    const num = parseInt(value) || 0;
    const newDate = new Date(tempDate);
    if (part === "hour") {
      const validHour = Math.max(1, Math.min(12, num));
      const hour24 = isAM ? validHour === 12 ? 0 : validHour : validHour === 12 ? 12 : validHour + 12;
      newDate.setHours(hour24);
    }
    if (part === "minute") {
      const validMinute = Math.max(0, Math.min(59, num));
      newDate.setMinutes(validMinute);
    }
    setTempDate(newDate);
  };

  const toggleAMPM = (am: boolean) => {
    setIsAM(am);
    const newDate = new Date(tempDate);
    const currentHour = newDate.getHours();
    if (am && currentHour >= 12) {
      newDate.setHours(currentHour === 12 ? 0 : currentHour - 12);
    } else if (!am && currentHour < 12) {
      newDate.setHours(currentHour === 0 ? 12 : currentHour + 12);
    }
    setTempDate(newDate);
  };

  const get12HourFormat = () => {
    const hours = tempDate.getHours();
    return hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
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

      <Modal visible={showModal} transparent animationType="fade" onRequestClose={handleCancel}>
        <Pressable style={styles.modalOverlay} onPress={handleCancel}>
          <Pressable
            style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}
            onPress={(e) => e.stopPropagation()}
          >
            <ThemedText style={[styles.modalTitle, { color: theme.text }]}>
              {mode === "date" ? "Select Date" : "Select Time"}
            </ThemedText>

            {mode === "date" ? (
              <View style={styles.datePickerContainer}>
                {/* Day Picker */}
                <View style={styles.pickerColumn}>
                  <ThemedText style={[styles.pickerLabel, { color: theme.secondaryText }]}>
                    Day
                  </ThemedText>
                  <ScrollView
                    style={[
                      styles.scrollPicker,
                      { backgroundColor: theme.backgroundSecondary },
                    ]}
                    showsVerticalScrollIndicator={false}
                  >
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <Pressable
                        key={day}
                        onPress={() => updateDatePart("day", day.toString())}
                        style={[
                          styles.scrollItem,
                          tempDate.getDate() === day && {
                            backgroundColor: Colors.light.primary,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.scrollItemText,
                            tempDate.getDate() === day && { color: "#FFFFFF", fontWeight: "600" },
                          ]}
                        >
                          {day}
                        </ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      { backgroundColor: theme.backgroundSecondary, color: theme.text },
                    ]}
                    value={tempDate.getDate().toString()}
                    onChangeText={(v) => updateDatePart("day", v)}
                    keyboardType="numeric"
                    maxLength={2}
                    placeholder="Day"
                    placeholderTextColor={theme.secondaryText}
                  />
                </View>

                {/* Month Picker */}
                <View style={styles.pickerColumn}>
                  <ThemedText style={[styles.pickerLabel, { color: theme.secondaryText }]}>
                    Month
                  </ThemedText>
                  <ScrollView
                    style={[
                      styles.scrollPicker,
                      { backgroundColor: theme.backgroundSecondary },
                    ]}
                    showsVerticalScrollIndicator={false}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                      <Pressable
                        key={month}
                        onPress={() => updateDatePart("month", month.toString())}
                        style={[
                          styles.scrollItem,
                          tempDate.getMonth() + 1 === month && {
                            backgroundColor: Colors.light.primary,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.scrollItemText,
                            tempDate.getMonth() + 1 === month && {
                              color: "#FFFFFF",
                              fontWeight: "600",
                            },
                          ]}
                        >
                          {month}
                        </ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      { backgroundColor: theme.backgroundSecondary, color: theme.text },
                    ]}
                    value={(tempDate.getMonth() + 1).toString()}
                    onChangeText={(v) => updateDatePart("month", v)}
                    keyboardType="numeric"
                    maxLength={2}
                    placeholder="Month"
                    placeholderTextColor={theme.secondaryText}
                  />
                </View>

                {/* Year Picker */}
                <View style={styles.pickerColumn}>
                  <ThemedText style={[styles.pickerLabel, { color: theme.secondaryText }]}>
                    Year
                  </ThemedText>
                  <ScrollView
                    style={[
                      styles.scrollPicker,
                      { backgroundColor: theme.backgroundSecondary },
                    ]}
                    showsVerticalScrollIndicator={false}
                  >
                    {Array.from({ length: 531 }, (_, i) => 1500 + i).map((year) => (
                      <Pressable
                        key={year}
                        onPress={() => updateDatePart("year", year.toString())}
                        style={[
                          styles.scrollItem,
                          tempDate.getFullYear() === year && {
                            backgroundColor: Colors.light.primary,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.scrollItemText,
                            tempDate.getFullYear() === year && {
                              color: "#FFFFFF",
                              fontWeight: "600",
                            },
                          ]}
                        >
                          {year}
                        </ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      { backgroundColor: theme.backgroundSecondary, color: theme.text },
                    ]}
                    value={tempDate.getFullYear().toString()}
                    onChangeText={(v) => updateDatePart("year", v)}
                    keyboardType="numeric"
                    maxLength={4}
                    placeholder="Year"
                    placeholderTextColor={theme.secondaryText}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.timePickerContainer}>
                {/* Hour Picker */}
                <View style={styles.pickerColumn}>
                  <ThemedText style={[styles.pickerLabel, { color: theme.secondaryText }]}>
                    Hour
                  </ThemedText>
                  <ScrollView
                    style={[
                      styles.scrollPicker,
                      { backgroundColor: theme.backgroundSecondary },
                    ]}
                    showsVerticalScrollIndicator={false}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((hour) => (
                      <Pressable
                        key={hour}
                        onPress={() => updateTimePart("hour", hour.toString())}
                        style={[
                          styles.scrollItem,
                          get12HourFormat() === hour && {
                            backgroundColor: Colors.light.primary,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.scrollItemText,
                            get12HourFormat() === hour && {
                              color: "#FFFFFF",
                              fontWeight: "600",
                            },
                          ]}
                        >
                          {hour}
                        </ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                  <TextInput
                    style={[
                      styles.pickerInput,
                      { backgroundColor: theme.backgroundSecondary, color: theme.text },
                    ]}
                    value={get12HourFormat().toString()}
                    onChangeText={(v) => updateTimePart("hour", v)}
                    keyboardType="numeric"
                    maxLength={2}
                    placeholder="Hour"
                    placeholderTextColor={theme.secondaryText}
                  />
                </View>

                {/* AM/PM Toggle */}
                <View style={styles.pickerColumn}>
                  <ThemedText style={[styles.pickerLabel, { color: theme.secondaryText }]}>
                    Period
                  </ThemedText>
                  <View style={styles.ampmContainer}>
                    <Pressable
                      onPress={() => toggleAMPM(true)}
                      style={[
                        styles.ampmButton,
                        isAM && { backgroundColor: Colors.light.primary },
                      ]}
                    >
                      <ThemedText
                        style={[
                          styles.ampmText,
                          isAM && { color: "#FFFFFF", fontWeight: "600" },
                        ]}
                      >
                        AM
                      </ThemedText>
                    </Pressable>
                    <Pressable
                      onPress={() => toggleAMPM(false)}
                      style={[
                        styles.ampmButton,
                        !isAM && { backgroundColor: Colors.light.primary },
                      ]}
                    >
                      <ThemedText
                        style={[
                          styles.ampmText,
                          !isAM && { color: "#FFFFFF", fontWeight: "600" },
                        ]}
                      >
                        PM
                      </ThemedText>
                    </Pressable>
                  </View>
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
    minHeight: 44,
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
    width: "90%",
    maxHeight: "80%",
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
    ...Shadows.fab,
  },
  modalTitle: {
    ...Typography.h4,
    marginBottom: Spacing.xl,
    textAlign: "center",
  },
  datePickerContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Spacing.xl,
    height: 280,
  },
  timePickerContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Spacing.xl,
    height: 280,
  },
  pickerColumn: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: Spacing.sm,
  },
  pickerLabel: {
    ...Typography.small,
    marginBottom: Spacing.sm,
    fontWeight: "600",
  },
  scrollPicker: {
    height: 180,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.md,
  },
  scrollItem: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    alignItems: "center",
    minHeight: 40,
    justifyContent: "center",
    borderRadius: BorderRadius.xs,
  },
  scrollItemText: {
    ...Typography.body,
    textAlign: "center",
  },
  pickerInput: {
    ...Typography.body,
    textAlign: "center",
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    minWidth: 60,
    minHeight: 36,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  ampmContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    height: 180,
    justifyContent: "space-around",
  },
  ampmButton: {
    flex: 1,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  ampmText: {
    ...Typography.body,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.md,
    marginTop: Spacing.lg,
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
