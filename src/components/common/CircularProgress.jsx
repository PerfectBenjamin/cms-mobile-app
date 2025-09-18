/**
 * CircularProgress Component
 * A reusable circular progress indicator with customizable styling and animations
 */

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import { scaleWidth, scaleFont } from "../../utils/responsive";
import { COLORS, TYPOGRAPHY } from "../../constants/constants";

/**
 * CircularProgress component for displaying progress with a circular indicator
 * @param {Object} props - Component props
 * @param {number} props.progress - Progress percentage (0-100)
 * @param {number} [props.size=103.6] - Size of the circular progress
 * @param {number} [props.strokeWidth=6] - Width of the progress stroke
 * @param {string} [props.progressColor] - Color of the progress bar
 * @param {string} [props.backgroundColor='#1a1a1a'] - Background color
 * @param {string} [props.textColor] - Text color
 * @param {boolean} [props.showPercentage=true] - Whether to show percentage
 * @param {string} [props.label='Paid'] - Label text
 */
const CircularProgress = ({
  progress,
  size = 103.6,
  strokeWidth = 6,
  progressColor = COLORS.primary,
  backgroundColor = "#1a1a1a",
  textColor = COLORS.textWhite,
  showPercentage = true,
  label = "Paid",
}) => {
  // Scale dimensions based on screen size
  const scaledSize = scaleWidth(size);
  const scaledStrokeWidth = scaleWidth(strokeWidth);

  // Calculate circle properties
  const radius = (scaledSize - scaledStrokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = (progress / 100) * circumference;

  return (
    <View style={[styles.container, { width: scaledSize, height: scaledSize }]}>
      {/* SVG Circle Progress */}
      <Svg width={scaledSize} height={scaledSize} style={styles.svg}>
        <Defs>
          {/* Gradient definition for progress circle */}
          <LinearGradient
            id="progressGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <Stop offset="0%" stopColor={COLORS.primary} />
            <Stop offset="100%" stopColor={COLORS.primaryLight} />
          </LinearGradient>
        </Defs>

        {/* Background circle (full circle) */}
        <Circle
          cx={scaledSize / 2}
          cy={scaledSize / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={scaledStrokeWidth}
          fill="transparent"
        />

        {/* Progress circle (colored progress portion) */}
        <Circle
          cx={scaledSize / 2}
          cy={scaledSize / 2}
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth={scaledStrokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={circumference - strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${scaledSize / 2} ${scaledSize / 2})`}
        />
      </Svg>

      {/* Center text content */}
      <View style={styles.textContainer}>
        {/* Percentage text */}
        {showPercentage && (
          <Text
            style={[
              styles.percentageText,
              {
                color: textColor,
                fontSize: scaleFont(TYPOGRAPHY.fontSize["2xl"]),
              },
            ]}
          >
            {Math.round(progress)}%
          </Text>
        )}

        {/* Label text */}
        <Text
          style={[
            styles.labelText,
            {
              color: textColor,
              fontSize: scaleFont(TYPOGRAPHY.fontSize.sm),
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  svg: {
    position: "absolute",
  },
  textContainer: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  percentageText: {
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    lineHeight: scaleFont(24),
  },
  labelText: {
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginTop: scaleFont(2),
  },
});

export default CircularProgress;
