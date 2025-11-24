import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Milestone {
  id: string;
  title: string;
  date: Date;
}

interface MilestoneContextType {
  milestones: Milestone[];
  addMilestone: (title: string, date: Date) => void;
  updateMilestone: (id: string, title: string, date: Date) => void;
  deleteMilestone: (id: string) => void;
  getMilestone: (id: string) => Milestone | undefined;
}

const MilestoneContext = createContext<MilestoneContextType | undefined>(undefined);

const STORAGE_KEY = "@milestones";

export function MilestoneProvider({ children }: { children: ReactNode }) {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadMilestones();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveMilestones();
    }
  }, [milestones, isLoaded]);

  const loadMilestones = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const milestonesWithDates = parsed.map((m: any) => ({
          ...m,
          date: new Date(m.date),
        }));
        setMilestones(milestonesWithDates);
      }
    } catch (error) {
      console.error("Failed to load milestones:", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const saveMilestones = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(milestones));
    } catch (error) {
      console.error("Failed to save milestones:", error);
    }
  };

  const addMilestone = (title: string, date: Date) => {
    const newMilestone: Milestone = {
      id: Date.now().toString(),
      title,
      date,
    };
    setMilestones((prev) => [...prev, newMilestone]);
  };

  const updateMilestone = (id: string, title: string, date: Date) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, title, date } : m))
    );
  };

  const deleteMilestone = (id: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
  };

  const getMilestone = (id: string) => {
    return milestones.find((m) => m.id === id);
  };

  return (
    <MilestoneContext.Provider
      value={{
        milestones,
        addMilestone,
        updateMilestone,
        deleteMilestone,
        getMilestone,
      }}
    >
      {children}
    </MilestoneContext.Provider>
  );
}

export function useMilestones() {
  const context = useContext(MilestoneContext);
  if (!context) {
    throw new Error("useMilestones must be used within MilestoneProvider");
  }
  return context;
}
