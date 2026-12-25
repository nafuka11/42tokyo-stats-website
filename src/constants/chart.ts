import { CSSProperties } from "react";

// Highcharts v12は、コンテナのheightが"100%"で親要素のstyle属性にheightがないとき、
// グラフの高さを400pxに固定する。親要素の高さに合わせるため、heightの代わりにblockSizeを使う。
export const CHART_CONTAINER_STYLE: CSSProperties = {
  blockSize: "100%",
  width: "100%",
};
