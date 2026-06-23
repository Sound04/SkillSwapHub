import React, { createContext, useContext, useState, useEffect } from "react";
import { initialUsers, mockRewards } from "../data/users";

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [redeemedRewards, setRedeemedRewards] = useState([]);

  // Load initial state from LocalStorage or mock data
  useEffect(() => {
    const storedUsers = localStorage.getItem("skillswap_users");
    const storedSessions = localStorage.getItem("skillswap_sessions");
    const storedRedeemed = localStorage.getItem("skillswap_redeemed");
    const storedCurrentUser = localStorage.getItem("skillswap_currentuser");

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      localStorage.setItem("skillswap_users", JSON.stringify(initialUsers));
      setUsers(initialUsers);
    }

    if (storedSessions) {
      setSessions(JSON.parse(storedSessions));
    } else {
      // Create some initial completed/pending sessions to populate dashboards
      const initialSessions = [
        {
          id: "sess-1",
          mentorId: 2,
          mentorName: "Liam Carter",
          studentId: 1,
          studentName: "Soundarya",
          date: "2026-06-18",
          timeSlot: "14:00 - 15:00",
          skill: "UI/UX",
          status: "completed",
          coinsRewarded: true
        },
        {
          id: "sess-2",
          mentorId: 3,
          mentorName: "Priya Sharma",
          studentId: 1,
          studentName: "Soundarya",
          date: "2026-06-22",
          timeSlot: "11:00 - 12:00",
          skill: "Power BI",
          status: "pending",
          coinsRewarded: false
        }
      ];
      localStorage.setItem("skillswap_sessions", JSON.stringify(initialSessions));
      setSessions(initialSessions);
    }

    if (storedRedeemed) {
      setRedeemedRewards(JSON.parse(storedRedeemed));
    } else {
      setRedeemedRewards([]);
    }

    if (storedCurrentUser) {
      setCurrentUser(JSON.parse(storedCurrentUser));
    }
  }, []);

  // Update localStorage helper
  const saveUsers = (newUsers) => {
    setUsers(newUsers);
    localStorage.setItem("skillswap_users", JSON.stringify(newUsers));
  };

  const saveCurrentUser = (user) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem("skillswap_currentuser", JSON.stringify(user));
      // Update in main users array as well
      const updatedUsers = users.map((u) => (u.id === user.id ? user : u));
      saveUsers(updatedUsers);
    } else {
      localStorage.removeItem("skillswap_currentuser");
    }
  };

  const saveSessions = (newSessions) => {
    setSessions(newSessions);
    localStorage.setItem("skillswap_sessions", JSON.stringify(newSessions));
  };

  const saveRedeemedRewards = (newRedeemed) => {
    setRedeemedRewards(newRedeemed);
    localStorage.setItem("skillswap_redeemed", JSON.stringify(newRedeemed));
  };

  // Auth Operations
  const login = (email, password) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      saveCurrentUser(user);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const register = (profileData) => {
    const emailExists = users.some((u) => u.email.toLowerCase() === profileData.email.toLowerCase());
    if (emailExists) {
      return { success: false, message: "Email already registered" };
    }

    const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = {
      id: newId,
      name: profileData.name,
      email: profileData.email,
      password: profileData.password,
      avatar: profileData.avatar || `linear-gradient(135deg, ${getRandomGradient()})`,
      bio: profileData.bio || "Hello, I am new here!",
      skillsOffered: profileData.skillsOffered || [],
      skillsWanted: profileData.skillsWanted || [],
      experienceLevel: profileData.experienceLevel || "Beginner",
      category: profileData.category || "Development",
      coins: 50, // Starter coins
      connections: [],
      following: [],
      followers: [],
      skillsLearned: [],
      reviews: []
    };

    const newUsersList = [...users, newUser];
    saveUsers(newUsersList);
    saveCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    saveCurrentUser(null);
  };

  const updateProfile = (updatedData) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData };
    saveCurrentUser(updated);
  };

  // Connection System
  const sendConnectionRequest = (targetUserId) => {
    if (!currentUser) return;

    // Check if request already sent or received or connected
    const alreadySent = currentUser.requestsSent?.includes(targetUserId);
    const alreadyConnected = currentUser.connections?.includes(targetUserId);
    if (alreadySent || alreadyConnected) return;

    // Update current user
    const userSent = currentUser.requestsSent ? [...currentUser.requestsSent, targetUserId] : [targetUserId];
    const updatedSelf = { ...currentUser, requestsSent: userSent };

    // Update target user
    const updatedUsersList = users.map((u) => {
      if (u.id === targetUserId) {
        const rec = u.requestsReceived ? [...u.requestsReceived, currentUser.id] : [currentUser.id];
        return { ...u, requestsReceived: rec };
      }
      if (u.id === currentUser.id) {
        return updatedSelf;
      }
      return u;
    });

    saveUsers(updatedUsersList);
    saveCurrentUser(updatedSelf);
  };

  const acceptConnectionRequest = (senderId) => {
    if (!currentUser) return;

    const selfReqRec = (currentUser.requestsReceived || []).filter((id) => id !== senderId);
    const selfConn = [...(currentUser.connections || []), senderId];
    
    // Auto-follow when connecting
    const selfFollowing = currentUser.following?.includes(senderId) 
      ? currentUser.following 
      : [...(currentUser.following || []), senderId];

    const updatedSelf = {
      ...currentUser,
      requestsReceived: selfReqRec,
      connections: selfConn,
      following: selfFollowing
    };

    const updatedUsersList = users.map((u) => {
      if (u.id === senderId) {
        const uSent = (u.requestsSent || []).filter((id) => id !== currentUser.id);
        const uConn = [...(u.connections || []), currentUser.id];
        const uFollowers = u.followers?.includes(currentUser.id)
          ? u.followers
          : [...(u.followers || []), currentUser.id];
        return {
          ...u,
          requestsSent: uSent,
          connections: uConn,
          followers: uFollowers
        };
      }
      if (u.id === currentUser.id) {
        return updatedSelf;
      }
      return u;
    });

    saveUsers(updatedUsersList);
    saveCurrentUser(updatedSelf);
  };

  const rejectConnectionRequest = (senderId) => {
    if (!currentUser) return;

    const selfReqRec = (currentUser.requestsReceived || []).filter((id) => id !== senderId);
    const updatedSelf = { ...currentUser, requestsReceived: selfReqRec };

    const updatedUsersList = users.map((u) => {
      if (u.id === senderId) {
        const uSent = (u.requestsSent || []).filter((id) => id !== currentUser.id);
        return { ...u, requestsSent: uSent };
      }
      if (u.id === currentUser.id) {
        return updatedSelf;
      }
      return u;
    });

    saveUsers(updatedUsersList);
    saveCurrentUser(updatedSelf);
  };

  const followUser = (targetUserId) => {
    if (!currentUser) return;

    const isFollowing = currentUser.following?.includes(targetUserId);
    let updatedFollowing;
    
    if (isFollowing) {
      updatedFollowing = (currentUser.following || []).filter((id) => id !== targetUserId);
    } else {
      updatedFollowing = [...(currentUser.following || []), targetUserId];
    }

    const updatedSelf = { ...currentUser, following: updatedFollowing };

    const updatedUsersList = users.map((u) => {
      if (u.id === targetUserId) {
        let updatedFollowers;
        if (isFollowing) {
          updatedFollowers = (u.followers || []).filter((id) => id !== currentUser.id);
        } else {
          updatedFollowers = [...(u.followers || []), currentUser.id];
        }
        return { ...u, followers: updatedFollowers };
      }
      if (u.id === currentUser.id) {
        return updatedSelf;
      }
      return u;
    });

    saveUsers(updatedUsersList);
    saveCurrentUser(updatedSelf);
  };

  // Session Booking
  const bookSession = (mentorId, date, timeSlot, skill) => {
    if (!currentUser) return { success: false, message: "Please log in to book a session" };

    const mentor = users.find((u) => u.id === mentorId);
    if (!mentor) return { success: false, message: "Mentor not found" };

    const newSession = {
      id: `sess-${Date.now()}`,
      mentorId,
      mentorName: mentor.name,
      studentId: currentUser.id,
      studentName: currentUser.name,
      date,
      timeSlot,
      skill,
      status: "pending",
      coinsRewarded: false
    };

    saveSessions([...sessions, newSession]);
    return { success: true, session: newSession };
  };

  const completeSession = (sessionId) => {
    const updatedSessions = sessions.map((sess) => {
      if (sess.id === sessionId && sess.status === "pending") {
        return { ...sess, status: "completed", coinsRewarded: true };
      }
      return sess;
    });

    const targetSession = sessions.find((sess) => sess.id === sessionId);
    if (!targetSession || targetSession.status !== "pending") return;

    // Distribute rewards: Teaching Session: +50 to Mentor. Completing Session: +20 to Student.
    const mentorId = targetSession.mentorId;
    const studentId = targetSession.studentId;
    const skillTaught = targetSession.skill;

    const updatedUsersList = users.map((u) => {
      let updatedUser = { ...u };
      if (u.id === mentorId) {
        // Mentor: +50 Coins
        updatedUser.coins = (u.coins || 0) + 50;
      }
      if (u.id === studentId) {
        // Student: +20 Coins & Add to skillsLearned if not present
        updatedUser.coins = (u.coins || 0) + 20;
        const skillsLearned = u.skillsLearned || [];
        if (!skillsLearned.includes(skillTaught)) {
          updatedUser.skillsLearned = [...skillsLearned, skillTaught];
        }
      }
      return updatedUser;
    });

    saveUsers(updatedUsersList);
    saveSessions(updatedSessions);

    // Refresh current user stats if they were student or mentor
    if (currentUser) {
      if (currentUser.id === studentId) {
        const freshUser = updatedUsersList.find((u) => u.id === studentId);
        saveCurrentUser(freshUser);
      } else if (currentUser.id === mentorId) {
        const freshUser = updatedUsersList.find((u) => u.id === mentorId);
        saveCurrentUser(freshUser);
      }
    }
  };

  const cancelSession = (sessionId) => {
    const updatedSessions = sessions.map((sess) => {
      if (sess.id === sessionId && sess.status === "pending") {
        return { ...sess, status: "cancelled" };
      }
      return sess;
    });
    saveSessions(updatedSessions);
  };

  // Daily Login Reward (+5 Coins)
  const claimDailyLogin = () => {
    if (!currentUser) return { success: false, message: "Please log in first" };

    const todayStr = new Date().toDateString();
    if (currentUser.lastDailyClaim === todayStr) {
      return { success: false, message: "You have already claimed your daily coins today!" };
    }

    const updatedSelf = {
      ...currentUser,
      coins: (currentUser.coins || 0) + 5,
      lastDailyClaim: todayStr
    };

    saveCurrentUser(updatedSelf);
    return { success: true, coinsEarned: 5 };
  };

  // Reward Store redemption
  const redeemReward = (rewardId) => {
    if (!currentUser) return { success: false, message: "Please log in first" };

    const reward = mockRewards.find((r) => r.id === rewardId);
    if (!reward) return { success: false, message: "Reward not found" };

    if ((currentUser.coins || 0) < reward.cost) {
      return { success: false, message: `Insufficient coins. You need ${reward.cost} coins but only have ${currentUser.coins}.` };
    }

    const updatedSelf = {
      ...currentUser,
      coins: currentUser.coins - reward.cost
    };

    const newRedeemedItem = {
      id: `red-${Date.now()}`,
      rewardId,
      userId: currentUser.id,
      title: reward.title,
      brand: reward.brand,
      cost: reward.cost,
      code: `SWAP-${reward.brand.substring(0, 3).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      date: new Date().toLocaleDateString()
    };

    saveCurrentUser(updatedSelf);
    saveRedeemedRewards([...redeemedRewards, newRedeemedItem]);

    return { success: true, redeemed: newRedeemedItem };
  };

  // Simulated Forgot Password
  const forgotPassword = (email) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      return { success: true, message: `A recovery code has been sent to ${email} (Mock: Your password is "${user.password}")` };
    }
    return { success: false, message: "Email not found" };
  };

  // Helper gradients
  const getRandomGradient = () => {
    const gradients = [
      "#667eea, #764ba2",
      "#ff9a9e, #fecfef",
      "#f6d365, #fda085",
      "#84fab0, #8fd3f4",
      "#a1c4fd, #c2e9fb"
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        sessions,
        redeemedRewards,
        login,
        register,
        logout,
        updateProfile,
        sendConnectionRequest,
        acceptConnectionRequest,
        rejectConnectionRequest,
        followUser,
        bookSession,
        completeSession,
        cancelSession,
        claimDailyLogin,
        redeemReward,
        forgotPassword,
        mockRewards
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
