import React from "react";
import { View } from "react-native";
import Svg, { Polygon } from "react-native-svg";
import { TEAM_COLORS } from "../../constants/colors";

// Drawn in a 100 x 10 box stretched to the bar's size.
// Half the horizontal shift of the diagonal between top and bottom edges.
const _SLANT = 3;

type Props = {
  scores: readonly [number, number] | number[];
  width?: number | `${number}%`;
  height?: number;
};

/**
 * Bar split by a diagonal into two trapezoids, team 1 color then team 2 color.
 * The split follows the score ratio; it sits in the center while both are at 0.
 */
const ScoreBar = ({ scores, width = "80%", height = 12 }: Props) => {
  const total = scores[0] + scores[1];
  const ratio = total > 0 ? scores[0] / total : 0.5;
  // Keep the whole diagonal inside the bar, even at 0% or 100%.
  const split = _SLANT + ratio * (100 - 2 * _SLANT);
  const top = split + _SLANT;
  const bottom = split - _SLANT;

  return (
    <View style={{ width, height }}>
      <Svg width="100%" height="100%" viewBox="0 0 100 10" preserveAspectRatio="none">
        <Polygon points={`0,0 ${top},0 ${bottom},10 0,10`} fill={TEAM_COLORS[0]} />
        <Polygon points={`${top},0 100,0 100,10 ${bottom},10`} fill={TEAM_COLORS[1]} />
      </Svg>
    </View>
  );
};

export default ScoreBar;
