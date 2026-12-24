import Highcharts from "highcharts";

// Highcharts v11以降で変わった既定のデザインを、公開当時（v10）の見た目に戻す
const axisLabelStyle = { color: "#666666", fontSize: "11px" };
const axisOptions = {
  lineColor: "#ccd6eb",
  tickColor: "#ccd6eb",
  title: { style: { color: "#666666", fontSize: "12px" } },
};

Highcharts.setOptions({
  colors: ["#7cb5ec"],
  chart: {
    style: {
      fontFamily:
        '"Lucida Grande", "Lucida Sans Unicode", Arial, Helvetica, sans-serif',
      fontSize: "12px",
    },
  },
  title: {
    minScale: 1,
    style: { color: "#333333", fontSize: "18px", fontWeight: "normal" },
  },
  tooltip: {
    backgroundColor: "rgba(247,247,247,0.85)",
    borderWidth: 1,
    shadow: { offsetX: 1, offsetY: 1, opacity: 0.15, width: 3 },
    style: { color: "#333333", fontSize: "12px" },
  },
  xAxis: { ...axisOptions, labels: { distance: 8, style: axisLabelStyle } },
  yAxis: { ...axisOptions, labels: { distance: 15, style: axisLabelStyle } },
  plotOptions: {
    series: { dataLabels: { style: { fontSize: "11px" } } },
    bar: { borderRadius: 0 },
    column: { borderRadius: 0 },
    pie: { borderRadius: 0, dataLabels: { connectorShape: "fixedOffset" } },
  },
});

export default Highcharts;
