import React, { useEffect, useMemo, useState } from 'react'
import ReactApexChart from 'react-apexcharts'

function LiveChart() {
    const API_KEY = import.meta.env.VITE_API_KEY; 
    const symbol = 'AAPL'; 
    const [stockData, setStockData] = useState([]);

    const formatStockData = (stockData) => {
        if (!stockData['Weekly Time Series']) return [];
        return Object.entries(stockData['Weekly Time Series']).map(([date, values]) => ({
            date,
            open: parseFloat(values['1. open']),
            high: parseFloat(values['2. high']),
            low: parseFloat(values['3. low']),
            close: parseFloat(values['4. close']),
            volume: parseInt(values['5. volume'], 10)
        }));

        
    };

    const fetchStockData = async () => {
        try {
            const response = await fetch(`https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=${symbol}&apikey=${API_KEY}`); 
            const data = await response.json();
            
            setStockData(data);
            console.log(data); 
        } catch (error) {
            console.error('Error fetching stock data:', error);
        }
    };

    

    useEffect(() => { 
        fetchStockData();
    }, []);
    
    const formattedData = useMemo(() => {
        const data = formatStockData(stockData);
        return data.map(item => ({
        x: new Date(item.date),
        y: [item.open, item.high, item.low, item.close]
        }));
    }, [stockData]);

    console.log('Formatted Data:', formattedData); 
    const options = {
        chart: {
        type: "candlestick",
        height: 350,
        },
        title: {
        text: "Candlestick Chart Example",
        align: "left",
        },
        xaxis: {
        type: "datetime",
        },
        yaxis: {
        tooltip: {
            enabled: true,
        },
        },
    };

  return (
    // <ReactApexChart
    //     type='candlestick'
    //     series={[
    //         {
    //             data: formattedData
    //         }
    //     ]}
    //     />
        <>
              <ReactApexChart 
                    options={options} 
                    series={[{ data: formattedData }]} 
                    type="candlestick" 
                    height={350} 
                    />
        </>
  )
}

export default LiveChart