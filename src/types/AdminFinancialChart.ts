export default interface CustomApexOptions {
  // Updated interface to include toolbar
  series: {
    name: string;
    data: number[];
  }[];
  chart: {
    height: number;
    type:
      | "line"
      | "area"
      | "bar"
      | "pie"
      | "donut"
      | "radialBar"
      | "scatter"
      | "bubble"
      | "heatmap"
      | "candlestick"
      | "boxPlot"
      | "radar"
      | "polarArea"
      | "rangeBar"
      | "rangeArea"
      | "treemap";
    zoom: {
      enabled: boolean;
    };
    toolbar: {
      // Added toolbar property
      show: boolean;
      opacity: number;
    };
  };
  dataLabels: {
    enabled: boolean;
  };
  stroke: {
    curve: "straight" | "smooth" | "stepline" | "linestep" | "monotoneCubic";
    width: number; // Ensure width is included here if needed
    colors: string[]; // Added colors property
  };
  title: {
    text?: string;
    align: "left" | "center" | "right";
    style: {
      fontSize: string;
      fontWeight?: string;
      colors?: string;
      color?: string;
      fontFamily?: string;
    };
  };
  grid: {
    show: boolean;
    borderColor: string;
    position: "back" | "front";
    xaxis: {
      lines: {
        show: boolean;
      };
    };
    yaxis: {
      lines: {
        show: boolean;
      };
    };
    padding: {
      top: number;
      right: number;
      bottom: number;
      left: number;
    };
  };
  xaxis: {
    type: "numeric" | "category" | "datetime";
    min: number;
    max: number;
    tickAmount: number;
    tickPlacement: string;
    categories?: string[];
    axisBorder: {
      show: boolean;
    };
    axisTicks: {
      show: boolean;
    };
    labels: {
      format: string;
      datetimeUTC: boolean;
      style: {
        fontSize: string;
        fontWeight?: string;
        colors: string;
        fontFamily?: string;
      };
    };
  };
  yaxis: {
    max: number;
    tickAmount: number;
    forceNiceScale: boolean;
    labels: {
      formatter: (value: number) => string;
      offsetX?: number;
      style?: {
        fontSize: string;
        fontWeight: string;
        colors: string;
        fontFamily: string;
        marginRight?: string;
      };
    };
  };
  fill: {
    type: "gradient";
    gradient: {
      type: "vertical";
      shadeIntensity: number;
      opacityFrom: number;
      opacityTo: number;
      stops: number[];
      colorStops: {
        offset: number;
        color: string;
        opacity: number;
      }[];
    };
  };
  markers?: {
    size: number;
    colors: string[];
    strokeColors: string;
    strokeWidth: number;
    shape: "circle" | "square" | "diamond" | "triangle";
    hover: {
      size: number;
      sizeOffset?: number;
    };
  };
  tooltip: {
    enabled: boolean;
    custom: (options: {
      series: number[][];
      seriesIndex: number;
      dataPointIndex: number; // More specifically: ApexOptions['chart']['events'] (but often typed as 'any')
      w;
    }) => string;
  };
  hover: {
    size: number;
    sizeOffset: number;
  };
}
