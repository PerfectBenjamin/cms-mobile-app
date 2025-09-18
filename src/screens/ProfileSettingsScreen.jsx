import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar as RNStatusBar,
  TextInput,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import { scaleWidth, scaleHeight, scaleFont } from "../utils/responsive";

const ProfileSettingsScreen = ({ onBack }) => {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Perfect Benjamin",
    phone: "+234 907 737 3738",
    staffId: "223234",
    email: "perfect1234@gmail.com",
    role: "Member",
  });

  // Handle system back button
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (onBack) {
          onBack();
          return true; // Prevent default back behavior
        }
        return false; // Allow default back behavior if no onBack handler
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription?.remove();
    }, [onBack])
  );

  const profileFields = [
    {
      id: 1,
      label: "Full Name",
      value: profileData.name,
      icon: "person",
      key: "name",
    },
    {
      id: 2,
      label: "Phone",
      value: profileData.phone,
      icon: "call",
      key: "phone",
    },
    {
      id: 3,
      label: "Staff ID",
      value: profileData.staffId,
      icon: "id-card",
      key: "staffId",
    },
    {
      id: 4,
      label: "Staff Email",
      value: profileData.email,
      icon: "mail",
      key: "email",
    },
    {
      id: 5,
      label: "Cooperative Role",
      value: profileData.role,
      icon: "business",
      key: "role",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save the data to your backend
    console.log("Profile saved:", profileData);
  };

  const handleFieldChange = (key, value) => {
    setProfileData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const renderProfileField = (field) => (
    <View key={field.id}>
      <View style={styles.fieldContainer}>
        <View style={styles.fieldLeft}>
          <View style={styles.iconContainer}>
            <Ionicons name={field.icon} size={scaleFont(16)} color="#031A6E" />
          </View>
          <View style={styles.fieldContent}>
            <Text style={styles.fieldLabel}>{field.label}</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={field.value}
                onChangeText={(value) => handleFieldChange(field.key, value)}
                placeholder={field.label}
                placeholderTextColor="rgba(0, 0, 0, 0.4)"
              />
            ) : (
              <Text style={styles.fieldValue}>{field.value}</Text>
            )}
          </View>
        </View>
      </View>
      {field.id < profileFields.length && <View style={styles.separator} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Status bar configuration */}
      <RNStatusBar barStyle="dark-content" backgroundColor="transparent" />
      <StatusBar
        style="dark"
        backgroundColor="transparent"
        translucent={false}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack || (() => router.back())}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={scaleFont(20)} color="#1C1B1F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity
          style={styles.editButton}
          activeOpacity={0.7}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Ionicons name="create" size={scaleFont(20)} color="#1C1B1F" />
        </TouchableOpacity>
      </View>

      {/* Profile Image and Name */}
      <View style={styles.profileSection}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
          }}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>{profileData.name}</Text>
      </View>

      {/* Profile Fields */}
      <View style={styles.fieldsContainer}>
        {profileFields.map(renderProfileField)}
      </View>

      {/* Save Button - Only show when editing */}
      {isEditing && (
        <View style={styles.saveButtonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(8),
    paddingBottom: scaleHeight(20),
    height: scaleHeight(64),
  },
  backButton: {
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: scaleFont(16),
    fontWeight: "700",
    color: "#1C1C1C",
    fontFamily: "Inter",
  },
  editButton: {
    width: scaleWidth(24),
    height: scaleWidth(24),
    justifyContent: "center",
    alignItems: "center",
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(16),
  },
  profileImage: {
    width: scaleWidth(65),
    height: scaleWidth(65),
    borderRadius: scaleWidth(32.5),
    marginBottom: scaleHeight(22),
  },
  profileName: {
    fontSize: scaleFont(18),
    fontWeight: "700",
    color: "#000000",
    fontFamily: "Inter",
  },
  fieldsContainer: {
    paddingHorizontal: scaleWidth(16),
    marginTop: scaleHeight(20),
    marginHorizontal: scaleWidth(10),
  },
  fieldContainer: {
    paddingVertical: scaleHeight(16),
  },
  fieldLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(20),
  },
  iconContainer: {
    width: scaleWidth(30),
    height: scaleWidth(30),
    backgroundColor: "rgba(3, 26, 110, 0.11)",
    borderRadius: scaleWidth(15),
    justifyContent: "center",
    alignItems: "center",
  },
  fieldContent: {
    flex: 1,
    gap: scaleHeight(10),
  },
  fieldLabel: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "rgba(18, 18, 18, 0.6)",
    fontFamily: "Inter",
  },
  fieldValue: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "#1C1B1F",
    fontFamily: "Inter",
  },
  separator: {
    height: 1,
    backgroundColor: "#EFEFEF",
    opacity: 0.6,
    marginLeft: scaleWidth(50),
  },
  textInput: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "#1C1B1F",
    fontFamily: "Inter",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(8),
    marginTop: scaleHeight(4),
  },
  saveButtonContainer: {
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(20),
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: "#031A6E",
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(16),
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: scaleFont(16),
    fontWeight: "700",
    fontFamily: "Inter",
  },
});

export default ProfileSettingsScreen;
