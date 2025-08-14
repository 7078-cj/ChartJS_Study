import React from 'react'
import {Line} from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function LineComponent() {

    const data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'My First Dataset',
                data: [65, 59, 80, 81, 56, 55, 40],
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            },
             {
                label: 'My Second Dataset',
                data: [80, 59, 20, 71, 56, 100, 38],
                fill: false,
                borderColor: 'rgba(192, 75, 75, 1)',
                tension: 0.1
            }
        ]
    };
    // the y axis will be the dataset values
    // the x axis will be the labels


  return (
    <Line
      data={data}
     width={2000}
     height={1000}
    />
  )
}

export default LineComponent