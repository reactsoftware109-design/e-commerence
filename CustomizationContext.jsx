// app/context/CustomizationContext.jsx
"use client";
import { createContext, useContext, useState, useCallback } from "react";

const CustomizationContext = createContext();

export function CustomizationProvider({ children }) {
  const [teamDesign, setTeamDesign] = useState({
    teamName: "",
    primaryColor: "#1e40af",
    secondaryColor: "#ffffff",
    accentColor: "#dc2626",
    logo: null,
    players: [
      {
        id: 1,
        name: "Player 1",
        number: "10",
        size: "M",
        position: "Forward",
      },
    ],
    designSpecs: {
      playerName: "PLAYER",
      playerNumber: "10",
      style: "t-shirt",
    },
  });

  const updateTeamDesign = useCallback((updates) => {
    setTeamDesign((prev) => ({ ...prev, ...updates }));
  }, []);

  const addPlayer = useCallback(
    (player) => {
      const newPlayer = {
        id: Date.now(),
        name: player.name || `Player ${teamDesign.players.length + 1}`,
        number: player.number || `${teamDesign.players.length + 1}`,
        size: player.size || "M",
        position: player.position || "Player",
        ...player,
      };

      setTeamDesign((prev) => ({
        ...prev,
        players: [...prev.players, newPlayer],
      }));
    },
    [teamDesign.players.length]
  );

  const removePlayer = useCallback((playerId) => {
    setTeamDesign((prev) => ({
      ...prev,
      players: prev.players.filter((p) => p.id !== playerId),
    }));
  }, []);

  const updatePlayer = useCallback((playerId, updates) => {
    setTeamDesign((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === playerId ? { ...p, ...updates } : p
      ),
    }));
  }, []);

  const resetDesign = useCallback(() => {
    setTeamDesign({
      teamName: "",
      primaryColor: "#1e40af",
      secondaryColor: "#ffffff",
      accentColor: "#dc2626",
      logo: null,
      players: [
        {
          id: 1,
          name: "Player 1",
          number: "10",
          size: "M",
          position: "Forward",
        },
      ],
      designSpecs: {
        playerName: "PLAYER",
        playerNumber: "10",
        style: "t-shirt",
      },
    });
  }, []);

  const value = {
    teamDesign,
    updateTeamDesign,
    addPlayer,
    removePlayer,
    updatePlayer,
    resetDesign,
  };

  return (
    <CustomizationContext.Provider value={value}>
      {children}
    </CustomizationContext.Provider>
  );
}

export const useCustomization = () => {
  const context = useContext(CustomizationContext);

  if (!context) {
    throw new Error(
      "useCustomization must be used within CustomizationProvider"
    );
  }

  return context;
};
