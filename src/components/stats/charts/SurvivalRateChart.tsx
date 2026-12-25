import HighchartsReact from "highcharts-react-official";
import Highcharts from "../../../utils/highcharts";
import { CHART_CONTAINER_STYLE } from "../../../constants/chart";

type Props = {
  beginAtList: string[];
  allStudents: number[];
  currentStudents: number[];
  futureStudentIndexes: number[];
};

const SurvivalRateChart = (props: Props) => {
  const { beginAtList, allStudents, currentStudents, futureStudentIndexes } =
    props;
  const studentsData = currentStudents
    .map((value, index) => ({ current: value, all: allStudents[index], index }))
    .filter((students) => !futureStudentIndexes.includes(students.index));

  const survivalRates = studentsData.map((students) => {
    const percent = (students.current / students.all) * 100;
    return {
      y: Math.round(percent * 100) / 100,
      current: students.current,
      bh: students.all - students.current,
    };
  });

  const options: Highcharts.Options = {
    title: {
      text: "生存率",
    },
    credits: {
      enabled: false,
    },
    xAxis: {
      categories: studentsData.map((v) => beginAtList[v.index]),
      labels: {
        // v12はdistanceの分だけラベルの幅を狭め、収まらない文字を省略する。
        // スマホ幅でも年が読めるよう、幅はv10と同じにして省略を無効にし、位置はxで指定する
        distance: 10,
        x: -15,
        style: { textOverflow: "none" },
      },
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        distance: 8,
        format: "{value}%",
      },
      max: 100,
    },
    chart: {
      marginRight: 50,
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      headerFormat: '<table><tr><th colspan="2">{point.key}</th></tr>',
      pointFormat:
        '<tr><td>在籍</td><td style="text-align: right"><b>{point.current}</b></td>' +
        '<tr><td>BH</td><td style="text-align: right"><b>{point.bh}</b></td>' +
        '<tr><td>生存率</td><td style="text-align: right">{point.y}%</td>',
      footerFormat: "</table>",
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
          format: "{y} %",
          overflow: "allow",
          crop: false,
        },
      },
    },
    series: [
      {
        type: "bar",
        data: survivalRates,
      },
    ],
  };
  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
      containerProps={{ style: CHART_CONTAINER_STYLE }}
    />
  );
};

export default SurvivalRateChart;
