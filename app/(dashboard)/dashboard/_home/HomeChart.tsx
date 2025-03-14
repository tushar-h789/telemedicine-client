// Import necessary libraries
"use client"
import React, { useEffect, useState } from "react";
import dynamic from 'next/dynamic';
// import { ApexOptions } from 'apexcharts'; // Commenting out the import to avoid conflict

const ReactApexChart = dynamic(() => import('react-apexcharts').then(mod => mod.default), {
    ssr: false
  });

interface CustomApexOptions  { // Updated interface to include toolbar
  series: {
    name: string;
    data: number[];
  }[];
  chart: {
    height: number;
    type: "line" | "area" | "bar" | "pie" | "donut" | "radialBar" | "scatter" | "bubble" | "heatmap" | "candlestick" | "boxPlot" | "radar" | "polarArea" | "rangeBar" | "rangeArea" | "treemap";
    zoom: {
      enabled: boolean;
    };
    toolbar: { // Added toolbar property
      show: boolean;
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
    text: string;
    align: "left" | "center" | "right";
    style: {
      fontSize: string;
      fontWeight: string;
      color: string;
      fontFamily: string;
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
    categories: string[];
    axisBorder: {
      show: boolean;
    };
    axisTicks: {
      show: boolean;
    };
    labels: {
      style: {
        fontSize: string;
        fontWeight: string;
        colors: string;
        fontFamily: string;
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
  markers: {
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
  hover: {
    size: number;
    sizeOffset: number;
  };

}

const HomeChart: React.FC = () => {
    const [windowWidth, setWindowWidth] = useState<number>(0); // State to hold window width

    useEffect(() => {
        // Set the window width when the component mounts
        setWindowWidth(window.innerWidth);

        // Optional: Update the window width on resize
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        // Cleanup the event listener on component unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const options: CustomApexOptions = {
        chart: {
          height: 319,
          type: "line",
          zoom: {
            enabled: false
          },
          toolbar: {
            show: false
          },

        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          curve: "straight", // Smooth lines
          width: 4,
          colors: ["#548885"] // Increase the width of the line for better visibility
        },
        title: {
          text: "Monthly Health Condition",
          align: "left",
          style: {
            fontSize: "16px",
            fontWeight: "semibold",
            color: "#004D49",
            fontFamily: "inter",

          }
        },
        grid: {
            show: true,
            borderColor: "#E6E6E6",
            position: "back",
            padding: {
                top: 20,    // Set the top padding
                right: 15,  // Set the right padding
                bottom: 20, // Set the bottom padding
                left: 15    // Set the left padding
            },
            xaxis: {
              lines: {
                show: true // Show vertical grid lines (column lines)
              }
            },
            yaxis: {
              lines: {
                show: false // Hide horizontal grid lines (row lines)
              }
            }

        },
        xaxis: {
          categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          axisBorder: {
            show: true
          },
          axisTicks: {
            show: true
          },
          labels: {
            style: {
              fontSize: "12px",
              fontWeight: "bold",
              colors: "rgba(25, 32, 49, 0.40)",
              fontFamily: "inter"
            },
          }
        },
        yaxis: {
            max: 10000,
            tickAmount:4,
            forceNiceScale: true, // Set the maximum value to 10000 (10k)
            labels: {
                formatter: function (value: number): string {
                    return Math.round(value / 1000) + "k";
                },
                style: {
                    fontSize: "12px",
                    fontWeight: "bold",
                    colors: "rgba(25, 32, 49, 0.40)",
                    fontFamily: "inter",

                },
                offsetX: -5,
            },

        },
        fill: {
            type: "gradient",
            gradient: {
              type: "vertical",
              shadeIntensity: 1,
              opacityFrom: 0.4,
              opacityTo: 0,
              stops: [0, 100],
              colorStops: [
                {
                  offset: 0,
                  color: "#4DD493", // Green color from your gradient
                  opacity: 0.4
                },
                {
                  offset: 100,
                  color: "#4DD48B", // Slightly different green for the gradient
                  opacity: 0
                }
              ]
            }
          },
          markers: {
            size: windowWidth < 768 ? 4 : 8, // Use the state variable for window width
            colors: ["#fff"], // Set the background color to white
            strokeColors: "#4DD493", // Set the border color to green
            strokeWidth: windowWidth < 768 ? 2 : 4, // Use the state variable for window width
            shape: 'circle',
            hover: {
              size: windowWidth < 768 ? 4 : 8 // Use the state variable for window width
            }
          },
          series: [
            {
              name: "Health Condition",
              data: [5500, 7200, 5500, 6000, 9900, 6000, 7200,6500,7000,6500,5500,4500] // Updated series data
            }
          ],
          hover: {
            size: 4,
            sizeOffset: 0
          }
      };

      return (
        <div className="">
          <ReactApexChart
            options={options}
            series={options.series}
            type="area"
            height={380}

          />
        </div>
      );
};

export default HomeChart;
