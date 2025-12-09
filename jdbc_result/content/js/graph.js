/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 0.0, "minX": 0.0, "maxY": 168848.0, "series": [{"data": [[0.0, 0.0], [0.1, 0.0], [0.2, 0.0], [0.3, 0.0], [0.4, 0.0], [0.5, 0.0], [0.6, 0.0], [0.7, 0.0], [0.8, 0.0], [0.9, 0.0], [1.0, 0.0], [1.1, 0.0], [1.2, 0.0], [1.3, 0.0], [1.4, 0.0], [1.5, 0.0], [1.6, 0.0], [1.7, 0.0], [1.8, 0.0], [1.9, 0.0], [2.0, 0.0], [2.1, 0.0], [2.2, 0.0], [2.3, 0.0], [2.4, 0.0], [2.5, 0.0], [2.6, 0.0], [2.7, 0.0], [2.8, 0.0], [2.9, 0.0], [3.0, 0.0], [3.1, 0.0], [3.2, 0.0], [3.3, 0.0], [3.4, 0.0], [3.5, 0.0], [3.6, 0.0], [3.7, 0.0], [3.8, 0.0], [3.9, 0.0], [4.0, 0.0], [4.1, 0.0], [4.2, 0.0], [4.3, 0.0], [4.4, 0.0], [4.5, 0.0], [4.6, 0.0], [4.7, 0.0], [4.8, 0.0], [4.9, 0.0], [5.0, 0.0], [5.1, 0.0], [5.2, 0.0], [5.3, 0.0], [5.4, 0.0], [5.5, 0.0], [5.6, 0.0], [5.7, 0.0], [5.8, 0.0], [5.9, 0.0], [6.0, 0.0], [6.1, 0.0], [6.2, 0.0], [6.3, 0.0], [6.4, 0.0], [6.5, 0.0], [6.6, 0.0], [6.7, 0.0], [6.8, 0.0], [6.9, 0.0], [7.0, 0.0], [7.1, 0.0], [7.2, 0.0], [7.3, 0.0], [7.4, 0.0], [7.5, 0.0], [7.6, 0.0], [7.7, 0.0], [7.8, 0.0], [7.9, 0.0], [8.0, 0.0], [8.1, 0.0], [8.2, 0.0], [8.3, 0.0], [8.4, 0.0], [8.5, 0.0], [8.6, 0.0], [8.7, 0.0], [8.8, 0.0], [8.9, 0.0], [9.0, 0.0], [9.1, 0.0], [9.2, 0.0], [9.3, 0.0], [9.4, 0.0], [9.5, 0.0], [9.6, 0.0], [9.7, 0.0], [9.8, 0.0], [9.9, 0.0], [10.0, 0.0], [10.1, 0.0], [10.2, 0.0], [10.3, 0.0], [10.4, 0.0], [10.5, 0.0], [10.6, 0.0], [10.7, 0.0], [10.8, 0.0], [10.9, 0.0], [11.0, 0.0], [11.1, 0.0], [11.2, 0.0], [11.3, 0.0], [11.4, 0.0], [11.5, 0.0], [11.6, 0.0], [11.7, 0.0], [11.8, 0.0], [11.9, 0.0], [12.0, 0.0], [12.1, 0.0], [12.2, 0.0], [12.3, 0.0], [12.4, 0.0], [12.5, 0.0], [12.6, 0.0], [12.7, 0.0], [12.8, 0.0], [12.9, 0.0], [13.0, 0.0], [13.1, 0.0], [13.2, 0.0], [13.3, 0.0], [13.4, 0.0], [13.5, 0.0], [13.6, 0.0], [13.7, 0.0], [13.8, 0.0], [13.9, 0.0], [14.0, 0.0], [14.1, 0.0], [14.2, 0.0], [14.3, 0.0], [14.4, 0.0], [14.5, 0.0], [14.6, 0.0], [14.7, 0.0], [14.8, 0.0], [14.9, 0.0], [15.0, 0.0], [15.1, 0.0], [15.2, 0.0], [15.3, 0.0], [15.4, 0.0], [15.5, 0.0], [15.6, 0.0], [15.7, 0.0], [15.8, 0.0], [15.9, 0.0], [16.0, 0.0], [16.1, 0.0], [16.2, 0.0], [16.3, 0.0], [16.4, 0.0], [16.5, 0.0], [16.6, 0.0], [16.7, 0.0], [16.8, 0.0], [16.9, 0.0], [17.0, 0.0], [17.1, 0.0], [17.2, 0.0], [17.3, 0.0], [17.4, 0.0], [17.5, 0.0], [17.6, 0.0], [17.7, 0.0], [17.8, 0.0], [17.9, 0.0], [18.0, 0.0], [18.1, 0.0], [18.2, 0.0], [18.3, 0.0], [18.4, 0.0], [18.5, 0.0], [18.6, 0.0], [18.7, 0.0], [18.8, 0.0], [18.9, 0.0], [19.0, 0.0], [19.1, 0.0], [19.2, 0.0], [19.3, 0.0], [19.4, 0.0], [19.5, 0.0], [19.6, 0.0], [19.7, 0.0], [19.8, 0.0], [19.9, 0.0], [20.0, 0.0], [20.1, 0.0], [20.2, 0.0], [20.3, 0.0], [20.4, 0.0], [20.5, 0.0], [20.6, 0.0], [20.7, 0.0], [20.8, 0.0], [20.9, 0.0], [21.0, 0.0], [21.1, 0.0], [21.2, 0.0], [21.3, 0.0], [21.4, 0.0], [21.5, 0.0], [21.6, 0.0], [21.7, 0.0], [21.8, 0.0], [21.9, 0.0], [22.0, 0.0], [22.1, 0.0], [22.2, 0.0], [22.3, 0.0], [22.4, 0.0], [22.5, 0.0], [22.6, 0.0], [22.7, 0.0], [22.8, 0.0], [22.9, 0.0], [23.0, 0.0], [23.1, 0.0], [23.2, 0.0], [23.3, 0.0], [23.4, 0.0], [23.5, 0.0], [23.6, 0.0], [23.7, 0.0], [23.8, 0.0], [23.9, 0.0], [24.0, 0.0], [24.1, 0.0], [24.2, 0.0], [24.3, 0.0], [24.4, 0.0], [24.5, 0.0], [24.6, 0.0], [24.7, 0.0], [24.8, 0.0], [24.9, 0.0], [25.0, 0.0], [25.1, 0.0], [25.2, 0.0], [25.3, 0.0], [25.4, 0.0], [25.5, 0.0], [25.6, 0.0], [25.7, 0.0], [25.8, 0.0], [25.9, 0.0], [26.0, 0.0], [26.1, 0.0], [26.2, 0.0], [26.3, 0.0], [26.4, 0.0], [26.5, 0.0], [26.6, 0.0], [26.7, 0.0], [26.8, 0.0], [26.9, 0.0], [27.0, 0.0], [27.1, 0.0], [27.2, 0.0], [27.3, 0.0], [27.4, 0.0], [27.5, 0.0], [27.6, 0.0], [27.7, 0.0], [27.8, 0.0], [27.9, 0.0], [28.0, 0.0], [28.1, 0.0], [28.2, 0.0], [28.3, 0.0], [28.4, 0.0], [28.5, 0.0], [28.6, 0.0], [28.7, 0.0], [28.8, 0.0], [28.9, 0.0], [29.0, 0.0], [29.1, 0.0], [29.2, 0.0], [29.3, 0.0], [29.4, 0.0], [29.5, 0.0], [29.6, 0.0], [29.7, 0.0], [29.8, 0.0], [29.9, 0.0], [30.0, 0.0], [30.1, 0.0], [30.2, 0.0], [30.3, 0.0], [30.4, 0.0], [30.5, 0.0], [30.6, 0.0], [30.7, 0.0], [30.8, 0.0], [30.9, 0.0], [31.0, 0.0], [31.1, 0.0], [31.2, 0.0], [31.3, 0.0], [31.4, 0.0], [31.5, 0.0], [31.6, 0.0], [31.7, 0.0], [31.8, 0.0], [31.9, 0.0], [32.0, 0.0], [32.1, 0.0], [32.2, 0.0], [32.3, 0.0], [32.4, 0.0], [32.5, 0.0], [32.6, 0.0], [32.7, 0.0], [32.8, 0.0], [32.9, 0.0], [33.0, 0.0], [33.1, 0.0], [33.2, 0.0], [33.3, 0.0], [33.4, 0.0], [33.5, 0.0], [33.6, 0.0], [33.7, 0.0], [33.8, 0.0], [33.9, 0.0], [34.0, 0.0], [34.1, 0.0], [34.2, 0.0], [34.3, 0.0], [34.4, 0.0], [34.5, 0.0], [34.6, 0.0], [34.7, 0.0], [34.8, 0.0], [34.9, 0.0], [35.0, 0.0], [35.1, 0.0], [35.2, 0.0], [35.3, 0.0], [35.4, 0.0], [35.5, 0.0], [35.6, 0.0], [35.7, 0.0], [35.8, 0.0], [35.9, 0.0], [36.0, 0.0], [36.1, 0.0], [36.2, 0.0], [36.3, 0.0], [36.4, 0.0], [36.5, 0.0], [36.6, 0.0], [36.7, 0.0], [36.8, 0.0], [36.9, 0.0], [37.0, 0.0], [37.1, 0.0], [37.2, 0.0], [37.3, 0.0], [37.4, 0.0], [37.5, 0.0], [37.6, 0.0], [37.7, 0.0], [37.8, 0.0], [37.9, 0.0], [38.0, 0.0], [38.1, 0.0], [38.2, 0.0], [38.3, 0.0], [38.4, 0.0], [38.5, 0.0], [38.6, 0.0], [38.7, 0.0], [38.8, 0.0], [38.9, 0.0], [39.0, 0.0], [39.1, 0.0], [39.2, 0.0], [39.3, 0.0], [39.4, 0.0], [39.5, 0.0], [39.6, 0.0], [39.7, 0.0], [39.8, 0.0], [39.9, 0.0], [40.0, 0.0], [40.1, 0.0], [40.2, 0.0], [40.3, 0.0], [40.4, 0.0], [40.5, 0.0], [40.6, 0.0], [40.7, 0.0], [40.8, 0.0], [40.9, 0.0], [41.0, 0.0], [41.1, 0.0], [41.2, 0.0], [41.3, 0.0], [41.4, 0.0], [41.5, 0.0], [41.6, 0.0], [41.7, 0.0], [41.8, 0.0], [41.9, 0.0], [42.0, 0.0], [42.1, 0.0], [42.2, 0.0], [42.3, 0.0], [42.4, 0.0], [42.5, 0.0], [42.6, 0.0], [42.7, 0.0], [42.8, 0.0], [42.9, 0.0], [43.0, 0.0], [43.1, 0.0], [43.2, 0.0], [43.3, 0.0], [43.4, 0.0], [43.5, 0.0], [43.6, 0.0], [43.7, 0.0], [43.8, 0.0], [43.9, 0.0], [44.0, 0.0], [44.1, 0.0], [44.2, 0.0], [44.3, 0.0], [44.4, 0.0], [44.5, 0.0], [44.6, 0.0], [44.7, 0.0], [44.8, 0.0], [44.9, 0.0], [45.0, 0.0], [45.1, 0.0], [45.2, 0.0], [45.3, 0.0], [45.4, 0.0], [45.5, 0.0], [45.6, 0.0], [45.7, 0.0], [45.8, 0.0], [45.9, 0.0], [46.0, 0.0], [46.1, 0.0], [46.2, 0.0], [46.3, 0.0], [46.4, 0.0], [46.5, 0.0], [46.6, 0.0], [46.7, 0.0], [46.8, 0.0], [46.9, 0.0], [47.0, 0.0], [47.1, 0.0], [47.2, 0.0], [47.3, 0.0], [47.4, 0.0], [47.5, 0.0], [47.6, 0.0], [47.7, 0.0], [47.8, 0.0], [47.9, 0.0], [48.0, 0.0], [48.1, 0.0], [48.2, 0.0], [48.3, 0.0], [48.4, 0.0], [48.5, 0.0], [48.6, 0.0], [48.7, 0.0], [48.8, 0.0], [48.9, 0.0], [49.0, 0.0], [49.1, 0.0], [49.2, 0.0], [49.3, 0.0], [49.4, 0.0], [49.5, 0.0], [49.6, 0.0], [49.7, 0.0], [49.8, 0.0], [49.9, 0.0], [50.0, 0.0], [50.1, 0.0], [50.2, 0.0], [50.3, 0.0], [50.4, 0.0], [50.5, 0.0], [50.6, 0.0], [50.7, 0.0], [50.8, 0.0], [50.9, 0.0], [51.0, 0.0], [51.1, 0.0], [51.2, 0.0], [51.3, 0.0], [51.4, 0.0], [51.5, 0.0], [51.6, 0.0], [51.7, 0.0], [51.8, 0.0], [51.9, 0.0], [52.0, 0.0], [52.1, 0.0], [52.2, 0.0], [52.3, 0.0], [52.4, 0.0], [52.5, 0.0], [52.6, 0.0], [52.7, 0.0], [52.8, 0.0], [52.9, 0.0], [53.0, 0.0], [53.1, 0.0], [53.2, 0.0], [53.3, 0.0], [53.4, 0.0], [53.5, 0.0], [53.6, 0.0], [53.7, 0.0], [53.8, 0.0], [53.9, 0.0], [54.0, 0.0], [54.1, 0.0], [54.2, 0.0], [54.3, 0.0], [54.4, 0.0], [54.5, 0.0], [54.6, 0.0], [54.7, 0.0], [54.8, 0.0], [54.9, 0.0], [55.0, 0.0], [55.1, 0.0], [55.2, 0.0], [55.3, 0.0], [55.4, 0.0], [55.5, 0.0], [55.6, 0.0], [55.7, 0.0], [55.8, 0.0], [55.9, 0.0], [56.0, 0.0], [56.1, 0.0], [56.2, 0.0], [56.3, 0.0], [56.4, 0.0], [56.5, 0.0], [56.6, 0.0], [56.7, 0.0], [56.8, 0.0], [56.9, 0.0], [57.0, 0.0], [57.1, 0.0], [57.2, 0.0], [57.3, 0.0], [57.4, 0.0], [57.5, 0.0], [57.6, 0.0], [57.7, 0.0], [57.8, 0.0], [57.9, 0.0], [58.0, 0.0], [58.1, 0.0], [58.2, 0.0], [58.3, 0.0], [58.4, 0.0], [58.5, 0.0], [58.6, 0.0], [58.7, 0.0], [58.8, 0.0], [58.9, 0.0], [59.0, 0.0], [59.1, 0.0], [59.2, 0.0], [59.3, 0.0], [59.4, 0.0], [59.5, 0.0], [59.6, 0.0], [59.7, 0.0], [59.8, 0.0], [59.9, 0.0], [60.0, 0.0], [60.1, 0.0], [60.2, 0.0], [60.3, 0.0], [60.4, 0.0], [60.5, 0.0], [60.6, 0.0], [60.7, 0.0], [60.8, 0.0], [60.9, 0.0], [61.0, 0.0], [61.1, 0.0], [61.2, 0.0], [61.3, 0.0], [61.4, 0.0], [61.5, 0.0], [61.6, 0.0], [61.7, 0.0], [61.8, 0.0], [61.9, 0.0], [62.0, 0.0], [62.1, 0.0], [62.2, 0.0], [62.3, 0.0], [62.4, 0.0], [62.5, 0.0], [62.6, 0.0], [62.7, 0.0], [62.8, 0.0], [62.9, 0.0], [63.0, 0.0], [63.1, 0.0], [63.2, 0.0], [63.3, 0.0], [63.4, 0.0], [63.5, 0.0], [63.6, 0.0], [63.7, 0.0], [63.8, 0.0], [63.9, 0.0], [64.0, 0.0], [64.1, 0.0], [64.2, 0.0], [64.3, 0.0], [64.4, 0.0], [64.5, 0.0], [64.6, 0.0], [64.7, 0.0], [64.8, 0.0], [64.9, 0.0], [65.0, 0.0], [65.1, 0.0], [65.2, 0.0], [65.3, 0.0], [65.4, 0.0], [65.5, 0.0], [65.6, 0.0], [65.7, 0.0], [65.8, 0.0], [65.9, 0.0], [66.0, 0.0], [66.1, 0.0], [66.2, 0.0], [66.3, 0.0], [66.4, 0.0], [66.5, 0.0], [66.6, 0.0], [66.7, 0.0], [66.8, 0.0], [66.9, 0.0], [67.0, 0.0], [67.1, 0.0], [67.2, 0.0], [67.3, 0.0], [67.4, 0.0], [67.5, 0.0], [67.6, 0.0], [67.7, 0.0], [67.8, 0.0], [67.9, 0.0], [68.0, 0.0], [68.1, 0.0], [68.2, 0.0], [68.3, 0.0], [68.4, 0.0], [68.5, 0.0], [68.6, 0.0], [68.7, 0.0], [68.8, 0.0], [68.9, 0.0], [69.0, 0.0], [69.1, 0.0], [69.2, 0.0], [69.3, 0.0], [69.4, 0.0], [69.5, 0.0], [69.6, 0.0], [69.7, 0.0], [69.8, 0.0], [69.9, 0.0], [70.0, 0.0], [70.1, 0.0], [70.2, 0.0], [70.3, 0.0], [70.4, 0.0], [70.5, 0.0], [70.6, 0.0], [70.7, 0.0], [70.8, 0.0], [70.9, 0.0], [71.0, 0.0], [71.1, 0.0], [71.2, 0.0], [71.3, 0.0], [71.4, 0.0], [71.5, 0.0], [71.6, 0.0], [71.7, 0.0], [71.8, 0.0], [71.9, 0.0], [72.0, 0.0], [72.1, 0.0], [72.2, 0.0], [72.3, 0.0], [72.4, 0.0], [72.5, 0.0], [72.6, 0.0], [72.7, 0.0], [72.8, 0.0], [72.9, 0.0], [73.0, 0.0], [73.1, 0.0], [73.2, 0.0], [73.3, 0.0], [73.4, 0.0], [73.5, 0.0], [73.6, 0.0], [73.7, 0.0], [73.8, 0.0], [73.9, 0.0], [74.0, 0.0], [74.1, 0.0], [74.2, 0.0], [74.3, 0.0], [74.4, 0.0], [74.5, 0.0], [74.6, 0.0], [74.7, 0.0], [74.8, 0.0], [74.9, 0.0], [75.0, 0.0], [75.1, 0.0], [75.2, 0.0], [75.3, 0.0], [75.4, 0.0], [75.5, 0.0], [75.6, 0.0], [75.7, 0.0], [75.8, 0.0], [75.9, 0.0], [76.0, 0.0], [76.1, 0.0], [76.2, 0.0], [76.3, 0.0], [76.4, 0.0], [76.5, 0.0], [76.6, 0.0], [76.7, 0.0], [76.8, 0.0], [76.9, 0.0], [77.0, 0.0], [77.1, 0.0], [77.2, 0.0], [77.3, 0.0], [77.4, 0.0], [77.5, 0.0], [77.6, 0.0], [77.7, 0.0], [77.8, 0.0], [77.9, 0.0], [78.0, 0.0], [78.1, 0.0], [78.2, 0.0], [78.3, 0.0], [78.4, 0.0], [78.5, 1.0], [78.6, 1.0], [78.7, 1.0], [78.8, 1.0], [78.9, 1.0], [79.0, 1.0], [79.1, 1.0], [79.2, 1.0], [79.3, 1.0], [79.4, 1.0], [79.5, 1.0], [79.6, 1.0], [79.7, 1.0], [79.8, 1.0], [79.9, 1.0], [80.0, 1.0], [80.1, 1.0], [80.2, 1.0], [80.3, 1.0], [80.4, 1.0], [80.5, 1.0], [80.6, 1.0], [80.7, 1.0], [80.8, 1.0], [80.9, 1.0], [81.0, 1.0], [81.1, 1.0], [81.2, 1.0], [81.3, 1.0], [81.4, 1.0], [81.5, 1.0], [81.6, 1.0], [81.7, 1.0], [81.8, 1.0], [81.9, 1.0], [82.0, 1.0], [82.1, 1.0], [82.2, 1.0], [82.3, 1.0], [82.4, 1.0], [82.5, 1.0], [82.6, 1.0], [82.7, 1.0], [82.8, 1.0], [82.9, 1.0], [83.0, 1.0], [83.1, 1.0], [83.2, 1.0], [83.3, 1.0], [83.4, 1.0], [83.5, 1.0], [83.6, 1.0], [83.7, 1.0], [83.8, 1.0], [83.9, 1.0], [84.0, 1.0], [84.1, 1.0], [84.2, 1.0], [84.3, 1.0], [84.4, 1.0], [84.5, 1.0], [84.6, 1.0], [84.7, 1.0], [84.8, 1.0], [84.9, 1.0], [85.0, 1.0], [85.1, 1.0], [85.2, 1.0], [85.3, 1.0], [85.4, 1.0], [85.5, 1.0], [85.6, 1.0], [85.7, 1.0], [85.8, 1.0], [85.9, 1.0], [86.0, 1.0], [86.1, 1.0], [86.2, 1.0], [86.3, 1.0], [86.4, 1.0], [86.5, 1.0], [86.6, 1.0], [86.7, 1.0], [86.8, 1.0], [86.9, 1.0], [87.0, 1.0], [87.1, 1.0], [87.2, 1.0], [87.3, 1.0], [87.4, 1.0], [87.5, 1.0], [87.6, 1.0], [87.7, 1.0], [87.8, 1.0], [87.9, 1.0], [88.0, 1.0], [88.1, 1.0], [88.2, 1.0], [88.3, 1.0], [88.4, 1.0], [88.5, 1.0], [88.6, 1.0], [88.7, 1.0], [88.8, 1.0], [88.9, 1.0], [89.0, 1.0], [89.1, 1.0], [89.2, 1.0], [89.3, 1.0], [89.4, 1.0], [89.5, 1.0], [89.6, 1.0], [89.7, 1.0], [89.8, 1.0], [89.9, 1.0], [90.0, 1.0], [90.1, 1.0], [90.2, 1.0], [90.3, 1.0], [90.4, 1.0], [90.5, 1.0], [90.6, 1.0], [90.7, 1.0], [90.8, 1.0], [90.9, 1.0], [91.0, 1.0], [91.1, 1.0], [91.2, 1.0], [91.3, 1.0], [91.4, 1.0], [91.5, 1.0], [91.6, 1.0], [91.7, 1.0], [91.8, 1.0], [91.9, 1.0], [92.0, 1.0], [92.1, 1.0], [92.2, 1.0], [92.3, 1.0], [92.4, 1.0], [92.5, 1.0], [92.6, 1.0], [92.7, 1.0], [92.8, 1.0], [92.9, 1.0], [93.0, 1.0], [93.1, 1.0], [93.2, 1.0], [93.3, 1.0], [93.4, 1.0], [93.5, 1.0], [93.6, 1.0], [93.7, 1.0], [93.8, 1.0], [93.9, 1.0], [94.0, 1.0], [94.1, 1.0], [94.2, 1.0], [94.3, 1.0], [94.4, 1.0], [94.5, 1.0], [94.6, 1.0], [94.7, 1.0], [94.8, 1.0], [94.9, 1.0], [95.0, 1.0], [95.1, 1.0], [95.2, 1.0], [95.3, 1.0], [95.4, 1.0], [95.5, 1.0], [95.6, 1.0], [95.7, 1.0], [95.8, 1.0], [95.9, 1.0], [96.0, 1.0], [96.1, 1.0], [96.2, 1.0], [96.3, 1.0], [96.4, 1.0], [96.5, 1.0], [96.6, 1.0], [96.7, 1.0], [96.8, 1.0], [96.9, 1.0], [97.0, 1.0], [97.1, 1.0], [97.2, 1.0], [97.3, 1.0], [97.4, 1.0], [97.5, 1.0], [97.6, 1.0], [97.7, 1.0], [97.8, 1.0], [97.9, 1.0], [98.0, 1.0], [98.1, 1.0], [98.2, 1.0], [98.3, 1.0], [98.4, 1.0], [98.5, 1.0], [98.6, 1.0], [98.7, 1.0], [98.8, 1.0], [98.9, 2.0], [99.0, 2.0], [99.1, 2.0], [99.2, 2.0], [99.3, 3.0], [99.4, 3.0], [99.5, 4.0], [99.6, 7.0], [99.7, 13.0], [99.8, 27.0], [99.9, 62.0], [100.0, 168848.0]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1.1623471E7, "series": [{"data": [[0.0, 1.1623471E7], [168800.0, 1.0], [109100.0, 1.0], [113100.0, 1.0], [100.0, 5203.0], [34500.0, 1.0], [136300.0, 1.0], [32900.0, 1.0], [200.0, 231.0], [63300.0, 1.0], [300.0, 56.0], [97800.0, 1.0], [400.0, 17.0], [114600.0, 1.0], [500.0, 5.0], [137200.0, 1.0], [600.0, 6.0], [700.0, 2.0], [800.0, 6.0], [900.0, 4.0], [1000.0, 1.0], [1100.0, 1.0], [1200.0, 3.0], [1300.0, 1.0], [1400.0, 2.0], [1500.0, 2.0], [1600.0, 1.0], [1700.0, 4.0], [1800.0, 6.0], [1900.0, 2.0], [2000.0, 2.0], [2300.0, 2.0], [2400.0, 6.0], [2500.0, 2.0], [2600.0, 1.0], [2800.0, 1.0], [3200.0, 1.0], [3700.0, 2.0], [3800.0, 4.0], [3900.0, 1.0], [4000.0, 2.0], [4300.0, 1.0], [4200.0, 2.0], [4100.0, 1.0], [4600.0, 2.0], [4500.0, 1.0], [4400.0, 2.0], [4700.0, 1.0], [4800.0, 4.0], [5100.0, 7.0], [5000.0, 2.0], [5200.0, 19.0], [5300.0, 9.0], [5400.0, 6.0], [5500.0, 9.0], [5600.0, 12.0], [5700.0, 5.0], [5800.0, 1.0], [5900.0, 1.0], [6400.0, 1.0], [6900.0, 2.0], [112900.0, 1.0], [7200.0, 1.0], [7400.0, 1.0], [7300.0, 1.0], [8100.0, 1.0], [8200.0, 3.0], [8700.0, 3.0], [8500.0, 4.0], [8900.0, 1.0], [9000.0, 2.0], [9200.0, 1.0], [9500.0, 2.0], [9700.0, 1.0], [9600.0, 2.0], [9300.0, 2.0], [9400.0, 3.0], [10200.0, 1.0], [9800.0, 3.0], [9900.0, 2.0], [10100.0, 1.0], [10500.0, 2.0], [10700.0, 3.0], [10400.0, 2.0], [10300.0, 1.0], [10600.0, 2.0], [11200.0, 4.0], [11000.0, 2.0], [11100.0, 1.0], [11700.0, 2.0], [11400.0, 1.0], [11300.0, 1.0], [11500.0, 1.0], [11800.0, 2.0], [12200.0, 1.0], [12100.0, 1.0], [12500.0, 1.0], [12700.0, 3.0], [12900.0, 3.0], [12800.0, 2.0], [13000.0, 1.0], [13100.0, 1.0], [13200.0, 1.0], [13500.0, 3.0], [14200.0, 1.0], [13900.0, 2.0], [14100.0, 3.0], [14000.0, 1.0], [14600.0, 1.0], [15300.0, 8.0], [15000.0, 3.0], [14900.0, 1.0], [15500.0, 1.0], [15400.0, 1.0], [15600.0, 1.0], [16600.0, 1.0], [16400.0, 2.0], [17200.0, 2.0], [18000.0, 2.0], [17600.0, 1.0], [18200.0, 1.0], [18400.0, 1.0], [18800.0, 1.0], [18600.0, 1.0], [20200.0, 1.0], [21000.0, 1.0], [22200.0, 1.0], [23200.0, 1.0], [23000.0, 1.0], [23600.0, 2.0], [24000.0, 1.0], [24600.0, 1.0], [24800.0, 1.0], [26400.0, 1.0], [25800.0, 1.0], [27200.0, 1.0], [27000.0, 1.0], [28600.0, 2.0], [29600.0, 3.0], [36800.0, 1.0], [37200.0, 1.0], [46400.0, 1.0], [56000.0, 1.0], [108000.0, 2.0], [112800.0, 2.0], [120000.0, 1.0], [164800.0, 1.0], [167300.0, 1.0], [115100.0, 1.0], [119100.0, 1.0], [127900.0, 1.0], [34300.0, 1.0], [36700.0, 1.0], [35500.0, 1.0], [39100.0, 1.0], [90200.0, 1.0], [107000.0, 3.0], [110200.0, 1.0], [114200.0, 2.0], [113400.0, 1.0], [116600.0, 1.0], [120600.0, 1.0], [123800.0, 1.0], [94100.0, 1.0], [111700.0, 1.0], [130900.0, 1.0], [16700.0, 1.0], [16500.0, 3.0], [18300.0, 1.0], [17700.0, 1.0], [17500.0, 1.0], [18100.0, 2.0], [17900.0, 1.0], [18900.0, 6.0], [18500.0, 1.0], [19100.0, 1.0], [19900.0, 1.0], [20100.0, 2.0], [21100.0, 1.0], [21500.0, 1.0], [22500.0, 1.0], [23300.0, 1.0], [22700.0, 1.0], [24900.0, 1.0], [24700.0, 1.0], [29700.0, 1.0], [39400.0, 1.0], [80400.0, 1.0], [95600.0, 1.0], [112400.0, 1.0], [111600.0, 1.0], [113200.0, 1.0], [120400.0, 1.0], [124400.0, 4.0], [129200.0, 1.0]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 168800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 31.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1.1628978E7, "series": [{"data": [[0.0, 1.1628978E7]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 31.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 124.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 217.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 3.0, "minX": 1.76529336E12, "maxY": 74.16600783823205, "series": [{"data": [[1.7652936E12, 3.0], [1.76529348E12, 42.0], [1.76529354E12, 22.3939393939394], [1.76529336E12, 50.0], [1.76529342E12, 74.16600783823205]], "isOverall": false, "label": "jp@gc - Stepping Thread Group", "isController": false}, {"data": [[1.76529336E12, 10.0], [1.76529342E12, 5.111111111111111]], "isOverall": false, "label": "Test response time", "isController": false}, {"data": [[1.76529378E12, 20.0], [1.7652936E12, 20.0], [1.76529366E12, 20.0], [1.76529348E12, 20.0], [1.76529396E12, 19.9997526264974], [1.76529354E12, 20.0], [1.76529384E12, 20.0], [1.76529336E12, 20.0], [1.7652939E12, 20.0], [1.76529342E12, 20.0], [1.76529372E12, 20.0]], "isOverall": false, "label": "Test throughput", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76529396E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 0.0, "minX": 2.0, "maxY": 21015.0, "series": [{"data": [[2.0, 1244.0], [3.0, 2884.0], [4.0, 3228.0], [5.0, 4812.0], [6.0, 11536.0], [7.0, 12721.0], [8.0, 13909.0], [9.0, 15090.0], [10.0, 15088.0], [11.0, 17962.0], [12.0, 18644.0], [14.0, 21015.0], [15.0, 0.33333333333333337], [16.0, 0.0], [19.0, 0.4673913043478262], [20.0, 0.7754851600714588], [21.0, 4.62969081897569], [22.0, 14.145546558704455], [23.0, 3926.0238095238096], [24.0, 3.7843761120298085], [25.0, 3.36271058865201], [26.0, 1.6165521884105234], [27.0, 707.8729281767955], [28.0, 1.6301154644943983], [29.0, 156.55402010050247], [30.0, 1447.0697674418604], [31.0, 4013.9032258064517], [33.0, 7.415397429795337], [32.0, 1.8419876803078623], [35.0, 188.99524564183838], [34.0, 1.5744289868231882], [37.0, 1.5587813317579489], [36.0, 2501.895833333333], [39.0, 28.285784074255016], [38.0, 2.6770107124638685], [41.0, 2.839086168363544], [40.0, 1489.6315789473683], [43.0, 11.43645534566314], [42.0, 1.6220978340228778], [45.0, 0.23728813559322035], [44.0, 0.22222222222222227], [47.0, 0.19626168224299073], [49.0, 1.812582041614298], [48.0, 26.49087072208459], [51.0, 9000.583333333332], [50.0, 0.22720694645441392], [53.0, 6.155097504294234], [52.0, 2.7989761345894477], [55.0, 157.7479338842975], [54.0, 1.692770024230774], [56.0, 1.0436764309142788], [59.0, 1.239423334690273], [58.0, 1.8657677303410138], [61.0, 1.5842885205881823], [60.0, 1.3945250190188707], [63.0, 0.6378303760613161], [62.0, 1.2132604167205092], [67.0, 0.1666666666666667], [66.0, 11.895369211514392], [65.0, 0.5274338245777092], [64.0, 0.6866146264759144], [71.0, 30.476953907815666], [70.0, 0.7183033090253892], [69.0, 0.19047619047619052], [68.0, 0.3333333333333333], [75.0, 10.18166267533354], [74.0, 6.921801689083522], [73.0, 14.551526717557255], [72.0, 31.315987933635018], [79.0, 2.226719067201081], [78.0, 0.13157894736842107], [77.0, 27.150265957446813], [76.0, 67.08736059479558], [80.0, 0.2891865566943997], [82.0, 0.3630952380952371], [81.0, 0.5], [86.0, 0.46748972918587745], [87.0, 0.21052631578947373], [85.0, 0.0], [84.0, 0.0], [88.0, 0.2065217391304348], [89.0, 0.1831683168316832], [90.0, 0.2528815066764407], [91.0, 0.2362686250970978], [92.0, 0.22543031649083797], [93.0, 0.2234702175238862], [94.0, 0.20465966194609408], [95.0, 0.20863309352517986], [98.0, 0.218557780395236], [99.0, 1.9127816496380017], [97.0, 0.0], [96.0, 0.0], [100.0, 0.2307164028048883], [101.0, 0.22675691244239532], [102.0, 0.21290686205438925], [103.0, 0.2375438157235852], [104.0, 0.4306928498603657], [105.0, 0.22291021671826608], [106.0, 0.39741634520498775], [107.0, 0.2251078056107381], [110.0, 0.6531128732917174], [111.0, 0.2758620689655173], [109.0, 0.21212121212121213], [108.0, 0.0], [115.0, 1.0], [114.0, 0.0], [113.0, 0.0], [112.0, 0.20091324200913258], [117.0, 0.2340843986489386], [118.0, 0.2332659612412315], [119.0, 2.456650045792204], [116.0, 1.0], [120.0, 0.24830553427241348]], "isOverall": false, "label": "JDBC Request", "isController": false}, {"data": [[33.82830966476987, 1.1430383469413208]], "isOverall": false, "label": "JDBC Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 120.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 0.0, "minX": 1.76529336E12, "maxY": 511429.5333333333, "series": [{"data": [[1.76529378E12, 496276.73333333334], [1.7652936E12, 511257.5], [1.76529366E12, 509527.2], [1.76529348E12, 505495.4666666667], [1.76529396E12, 469465.5333333333], [1.76529354E12, 507089.26666666666], [1.76529384E12, 511429.5333333333], [1.76529336E12, 12382.066666666668], [1.7652939E12, 508413.1], [1.76529342E12, 502353.36666666664], [1.76529372E12, 505695.23333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.76529378E12, 0.0], [1.7652936E12, 0.0], [1.76529366E12, 0.0], [1.76529348E12, 0.0], [1.76529396E12, 0.0], [1.76529354E12, 0.0], [1.76529384E12, 0.0], [1.76529336E12, 0.0], [1.7652939E12, 0.0], [1.76529342E12, 0.0], [1.76529372E12, 0.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76529396E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 0.6931676291896901, "minX": 1.76529336E12, "maxY": 3.573221296079593, "series": [{"data": [[1.76529378E12, 0.6931676291896901], [1.7652936E12, 1.0541114148284478], [1.76529366E12, 0.7228260499799449], [1.76529348E12, 0.9556967342404303], [1.76529396E12, 1.1083837464532376], [1.76529354E12, 3.573221296079593], [1.76529384E12, 0.7984362264048745], [1.76529336E12, 1.4307062364387235], [1.7652939E12, 0.8167185306593969], [1.76529342E12, 0.7090729825572221], [1.76529372E12, 0.9810263849959644]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76529396E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 0.6859369187970338, "minX": 1.76529336E12, "maxY": 3.565467960341918, "series": [{"data": [[1.76529378E12, 0.6859369187970338], [1.7652936E12, 1.0461602356282198], [1.76529366E12, 0.7165028677566166], [1.76529348E12, 0.9481701253634586], [1.76529396E12, 1.101772043471293], [1.76529354E12, 3.565467960341918], [1.76529384E12, 0.7918171327089008], [1.76529336E12, 1.3981241688248058], [1.7652939E12, 0.8109022630088271], [1.76529342E12, 0.7006901715466126], [1.76529372E12, 0.9747641151715685]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76529396E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0012664046476681843, "minX": 1.76529336E12, "maxY": 3.2802173292566033, "series": [{"data": [[1.76529378E12, 0.0017664203748688166], [1.7652936E12, 0.658501896467701], [1.76529366E12, 0.0016643534110315154], [1.76529348E12, 0.4973785455642717], [1.76529396E12, 0.0012664046476681843], [1.76529354E12, 3.2802173292566033], [1.76529384E12, 0.001453116447583643], [1.76529336E12, 0.5490305872471446], [1.7652939E12, 0.001413155299630713], [1.76529342E12, 0.22549658105871845], [1.76529372E12, 0.001305924905890244]], "isOverall": false, "label": "JDBC Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76529396E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.76529336E12, "maxY": 168848.0, "series": [{"data": [[1.76529378E12, 2561.0], [1.7652936E12, 168848.0], [1.76529366E12, 1485.0], [1.76529348E12, 97805.0], [1.76529396E12, 2884.0], [1.76529354E12, 130956.0], [1.76529384E12, 2336.0], [1.76529336E12, 2091.0], [1.7652939E12, 2445.0], [1.76529342E12, 46459.0], [1.76529372E12, 2471.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.76529378E12, 0.0], [1.7652936E12, 0.0], [1.76529366E12, 0.0], [1.76529348E12, 0.0], [1.76529396E12, 0.0], [1.76529354E12, 0.0], [1.76529384E12, 0.0], [1.76529336E12, 0.0], [1.7652939E12, 0.0], [1.76529342E12, 0.0], [1.76529372E12, 0.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.76529378E12, 1.0], [1.7652936E12, 1.0], [1.76529366E12, 1.0], [1.76529348E12, 1.0], [1.76529396E12, 1.0], [1.76529354E12, 1.0], [1.76529384E12, 1.0], [1.76529336E12, 1.0], [1.7652939E12, 1.0], [1.76529342E12, 1.0], [1.76529372E12, 1.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.76529378E12, 2.0], [1.7652936E12, 1.0], [1.76529366E12, 2.0], [1.76529348E12, 1.0], [1.76529396E12, 2.0], [1.76529354E12, 1.0], [1.76529384E12, 3.0], [1.76529336E12, 1.0], [1.7652939E12, 2.0], [1.76529342E12, 1.0], [1.76529372E12, 2.9900000000016007]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.76529378E12, 0.0], [1.7652936E12, 0.0], [1.76529366E12, 0.0], [1.76529348E12, 0.0], [1.76529396E12, 0.0], [1.76529354E12, 0.0], [1.76529384E12, 0.0], [1.76529336E12, 0.0], [1.7652939E12, 0.0], [1.76529342E12, 0.0], [1.76529372E12, 0.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.76529378E12, 1.0], [1.7652936E12, 1.0], [1.76529366E12, 1.0], [1.76529348E12, 1.0], [1.76529396E12, 1.0], [1.76529354E12, 1.0], [1.76529384E12, 1.0], [1.76529336E12, 1.0], [1.7652939E12, 1.0], [1.76529342E12, 1.0], [1.76529372E12, 1.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76529396E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 4360.0, "maxY": 39136.0, "series": [{"data": [[18259.0, 0.0], [19203.0, 0.0], [18995.0, 0.0], [18675.0, 0.0], [19059.0, 0.0], [18531.0, 0.0], [18451.0, 0.0], [18851.0, 0.0], [18499.0, 0.0], [19315.0, 0.0], [19363.0, 0.0], [19219.0, 0.0], [19123.0, 0.0], [19139.0, 0.0], [19523.0, 0.0], [20339.0, 0.0], [19987.0, 0.0], [20003.0, 0.0], [19811.0, 0.0], [19843.0, 0.0], [20115.0, 0.0], [20163.0, 0.0], [20051.0, 0.0], [20019.0, 0.0], [19731.0, 0.0], [19763.0, 0.0], [19491.0, 0.0], [19891.0, 0.0], [19923.0, 0.0], [19875.0, 0.0], [19571.0, 0.0], [19651.0, 0.0], [8817.0, 0.0], [18274.0, 0.0], [18226.0, 0.0], [18114.0, 0.0], [18978.0, 0.0], [19074.0, 0.0], [19042.0, 0.0], [18946.0, 0.0], [19026.0, 0.0], [19202.0, 0.0], [18706.0, 0.0], [18610.0, 0.0], [19170.0, 0.0], [19282.0, 0.0], [19266.0, 0.0], [19298.0, 0.0], [19362.0, 0.0], [20034.0, 0.0], [19906.0, 0.0], [19858.0, 0.0], [19874.0, 0.0], [20098.0, 0.0], [20194.0, 0.0], [20066.0, 0.0], [20050.0, 0.0], [20002.0, 0.0], [19794.0, 0.0], [19474.0, 0.0], [19922.0, 0.0], [20610.0, 0.0], [20786.0, 0.0], [18369.0, 0.0], [18353.0, 0.0], [19057.0, 0.0], [19393.0, 0.0], [19185.0, 0.0], [19121.0, 0.0], [19105.0, 0.0], [19073.0, 0.0], [19169.0, 0.0], [19425.0, 0.0], [18993.0, 0.0], [19009.0, 0.0], [18913.0, 0.0], [18721.0, 0.0], [18817.0, 0.0], [18465.0, 0.0], [18625.0, 0.0], [19825.0, 0.0], [19793.0, 0.0], [19857.0, 0.0], [19761.0, 0.0], [19745.0, 0.0], [19713.0, 0.0], [19617.0, 0.0], [20097.0, 0.0], [20065.0, 0.0], [20145.0, 0.0], [20177.0, 0.0], [19969.0, 0.0], [19985.0, 0.0], [20001.0, 0.0], [20017.0, 0.0], [20033.0, 0.0], [19905.0, 0.0], [19937.0, 0.0], [20641.0, 0.0], [4360.0, 0.0], [15296.0, 0.0], [17488.0, 0.0], [18128.0, 0.0], [18544.0, 0.0], [18896.0, 0.0], [18992.0, 0.0], [19040.0, 0.0], [19168.0, 0.0], [19184.0, 0.0], [19072.0, 0.0], [19056.0, 0.0], [18736.0, 0.0], [18752.0, 0.0], [18816.0, 0.0], [19296.0, 0.0], [19264.0, 0.0], [19200.0, 0.0], [19248.0, 0.0], [18960.0, 0.0], [18880.0, 0.0], [18832.0, 0.0], [18848.0, 0.0], [20368.0, 0.0], [19520.0, 0.0], [19792.0, 0.0], [19760.0, 0.0], [19856.0, 0.0], [20064.0, 0.0], [20016.0, 0.0], [20160.0, 0.0], [20192.0, 0.0], [20128.0, 0.0], [19984.0, 0.0], [20240.0, 0.0], [20288.0, 0.0], [19680.0, 0.0], [19552.0, 0.0], [19584.0, 0.0], [19648.0, 0.0], [20544.0, 0.0], [18359.0, 0.0], [18967.0, 0.0], [18551.0, 0.0], [18839.0, 0.0], [19175.0, 0.0], [18919.0, 0.0], [19511.0, 0.0], [19927.0, 0.0], [19495.0, 0.0], [19847.0, 0.0], [19895.0, 0.0], [20279.0, 0.0], [19559.0, 0.0], [19543.0, 0.0], [19975.0, 0.0], [20311.0, 0.0], [20023.0, 0.0], [20007.0, 0.0], [20039.0, 0.0], [20071.0, 0.0], [20087.0, 0.0], [20103.0, 0.0], [20183.0, 0.0], [20167.0, 0.0], [20135.0, 0.0], [19959.0, 0.0], [18982.0, 0.0], [19030.0, 0.0], [18998.0, 0.0], [18870.0, 0.0], [18966.0, 0.0], [19318.0, 0.0], [18774.0, 0.0], [18710.0, 0.0], [18694.0, 0.0], [19062.0, 0.0], [19078.0, 0.0], [19974.0, 0.0], [19990.0, 0.0], [19830.0, 0.0], [19862.0, 0.0], [20038.0, 0.0], [20054.0, 0.0], [20086.0, 0.0], [20134.0, 0.0], [20166.0, 0.0], [20150.0, 0.0], [20006.0, 0.0], [19814.0, 0.0], [19766.0, 0.0], [20262.0, 0.0], [19606.0, 0.0], [19926.0, 0.0], [19942.0, 0.0], [19910.0, 0.0], [20518.0, 0.0], [20614.0, 0.0], [18325.0, 0.0], [19269.0, 0.0], [19189.0, 0.0], [19077.0, 0.0], [19093.0, 0.0], [19061.0, 0.0], [19013.0, 0.0], [18645.0, 0.0], [18981.0, 0.0], [19413.0, 0.0], [18949.0, 0.0], [19221.0, 0.0], [18517.0, 0.0], [18693.0, 0.0], [18869.0, 0.0], [18853.0, 0.0], [20101.0, 0.0], [20005.0, 0.0], [20053.0, 0.0], [19909.0, 0.0], [19749.0, 0.0], [20197.0, 0.0], [20117.0, 0.0], [19989.0, 0.0], [20565.0, 0.0], [7437.0, 0.0], [18180.0, 0.0], [18212.0, 0.0], [19236.0, 0.0], [18532.0, 0.0], [18820.0, 0.0], [18660.0, 0.0], [19316.0, 0.0], [19364.0, 0.0], [19332.0, 0.0], [19300.0, 0.0], [19428.0, 0.0], [19380.0, 0.0], [18596.0, 0.0], [18612.0, 0.0], [19140.0, 0.0], [19092.0, 0.0], [19188.0, 0.0], [19060.0, 0.0], [18692.0, 0.0], [18740.0, 0.0], [18772.0, 0.0], [18884.0, 0.0], [18836.0, 0.0], [18916.0, 0.0], [18932.0, 0.0], [18500.0, 0.0], [20004.0, 0.0], [20052.0, 0.0], [20068.0, 0.0], [20132.0, 0.0], [19972.0, 0.0], [19908.0, 0.0], [19924.0, 0.0], [19956.0, 0.0], [19524.0, 0.0], [19588.0, 0.0], [19668.0, 0.0], [19652.0, 0.0], [19508.0, 0.0], [17211.0, 0.0], [18955.0, 0.0], [19003.0, 0.0], [19083.0, 0.0], [19051.0, 0.0], [18587.0, 0.0], [18747.0, 0.0], [19275.0, 0.0], [19371.0, 0.0], [19259.0, 0.0], [18619.0, 0.0], [19147.0, 0.0], [19131.0, 0.0], [19979.0, 0.0], [20155.0, 0.0], [20107.0, 0.0], [20059.0, 0.0], [20027.0, 0.0], [20043.0, 0.0], [20011.0, 0.0], [19771.0, 0.0], [19739.0, 0.0], [19963.0, 0.0], [19883.0, 0.0], [19643.0, 0.0], [19531.0, 0.0], [19691.0, 0.0], [20315.0, 0.0], [15397.0, 0.0], [17930.0, 0.0], [18170.0, 0.0], [19034.0, 0.0], [19402.0, 0.0], [19178.0, 0.0], [19146.0, 0.0], [18810.0, 0.0], [18554.0, 0.0], [19370.0, 0.0], [18746.0, 0.0], [19082.0, 0.0], [19098.0, 0.0], [18938.0, 0.0], [20058.0, 0.0], [19658.0, 0.0], [19674.0, 0.0], [19994.0, 0.0], [20234.0, 0.0], [20266.0, 0.0], [20154.0, 0.0], [20106.0, 0.0], [20170.0, 0.0], [20090.0, 0.0], [19770.0, 0.0], [19722.0, 0.0], [19738.0, 0.0], [19514.0, 0.0], [19530.0, 0.0], [19962.0, 0.0], [19482.0, 0.0], [19930.0, 0.0], [19914.0, 0.0], [19898.0, 0.0], [18041.0, 0.0], [18361.0, 0.0], [17785.0, 0.0], [18425.0, 0.0], [19337.0, 0.0], [18681.0, 0.0], [18937.0, 0.0], [19177.0, 0.0], [19113.0, 0.0], [19081.0, 0.0], [19145.0, 0.0], [19305.0, 0.0], [19289.0, 0.0], [19049.0, 0.0], [19401.0, 0.0], [19449.0, 0.0], [18969.0, 0.0], [19273.0, 0.0], [19225.0, 0.0], [18665.0, 0.0], [18489.0, 0.0], [18873.0, 0.0], [19961.0, 0.0], [19881.0, 0.0], [19785.0, 0.0], [19673.0, 0.0], [19625.0, 0.0], [19465.0, 0.0], [20361.0, 0.0], [19993.0, 0.0], [20105.0, 0.0], [20089.0, 0.0], [20073.0, 0.0], [19897.0, 0.0], [19945.0, 0.0], [21049.0, 0.0], [20665.0, 0.0], [16952.0, 0.0], [18296.0, 0.0], [19256.0, 0.0], [18936.0, 0.0], [19016.0, 0.0], [19096.0, 0.0], [19048.0, 0.0], [18792.0, 0.0], [18664.0, 0.0], [18600.0, 0.0], [19272.0, 0.0], [19240.0, 0.0], [19208.0, 0.0], [19448.0, 0.0], [19384.0, 0.0], [18952.0, 0.0], [18856.0, 0.0], [20424.0, 0.0], [19880.0, 0.0], [19848.0, 0.0], [19800.0, 0.0], [19768.0, 0.0], [19720.0, 0.0], [20088.0, 0.0], [20040.0, 0.0], [20056.0, 0.0], [20232.0, 0.0], [20408.0, 0.0], [19528.0, 0.0], [19544.0, 0.0], [20648.0, 0.0], [18623.0, 0.0], [19215.0, 0.0], [19279.0, 0.0], [19295.0, 0.0], [19359.0, 0.0], [18591.0, 0.0], [19439.0, 0.0], [19391.0, 0.0], [18879.0, 0.0], [18911.0, 0.0], [18943.0, 0.0], [18847.0, 0.0], [18991.0, 0.0], [19023.0, 0.0], [19007.0, 0.0], [19167.0, 0.0], [19135.0, 0.0], [19663.0, 0.0], [19503.0, 0.0], [19871.0, 0.0], [19791.0, 0.0], [19855.0, 0.0], [20271.0, 0.0], [19695.0, 0.0], [20287.0, 0.0], [19983.0, 0.0], [20063.0, 0.0], [20015.0, 0.0], [20111.0, 0.0], [20207.0, 0.0], [20191.0, 0.0], [19935.0, 0.0], [18238.0, 0.0], [19342.0, 0.0], [18894.0, 0.0], [18798.0, 0.0], [19214.0, 0.0], [18942.0, 0.0], [19022.0, 0.0], [19198.0, 0.0], [19118.0, 0.0], [19102.0, 0.0], [19054.0, 0.0], [19998.0, 0.0], [19982.0, 0.0], [20318.0, 0.0], [20046.0, 0.0], [20094.0, 0.0], [20014.0, 0.0], [20030.0, 0.0], [19790.0, 0.0], [19726.0, 0.0], [19694.0, 0.0], [20286.0, 0.0], [19950.0, 0.0], [19566.0, 0.0], [20510.0, 0.0], [18637.0, 0.0], [18605.0, 0.0], [18925.0, 0.0], [19085.0, 0.0], [19101.0, 0.0], [19197.0, 0.0], [19117.0, 0.0], [18621.0, 0.0], [19341.0, 0.0], [19389.0, 0.0], [19277.0, 0.0], [18973.0, 0.0], [19405.0, 0.0], [18589.0, 0.0], [18877.0, 0.0], [18813.0, 0.0], [18861.0, 0.0], [19981.0, 0.0], [20253.0, 0.0], [19869.0, 0.0], [20109.0, 0.0], [20157.0, 0.0], [20125.0, 0.0], [20397.0, 0.0], [20077.0, 0.0], [20045.0, 0.0], [20029.0, 0.0], [19533.0, 0.0], [19965.0, 0.0], [19789.0, 0.0], [19821.0, 0.0], [19837.0, 0.0], [20637.0, 0.0], [19420.0, 0.0], [19388.0, 0.0], [19004.0, 0.0], [18572.0, 0.0], [19068.0, 0.0], [19084.0, 0.0], [19196.0, 0.0], [19020.0, 0.0], [18732.0, 0.0], [18860.0, 0.0], [18892.0, 0.0], [19708.0, 0.0], [19996.0, 0.0], [19868.0, 0.0], [19932.0, 0.0], [19852.0, 0.0], [19788.0, 0.0], [19804.0, 0.0], [19836.0, 0.0], [20028.0, 0.0], [20124.0, 0.0], [20108.0, 0.0], [20076.0, 0.0], [20012.0, 0.0], [19964.0, 0.0], [19484.0, 0.0], [19644.0, 0.0], [19628.0, 0.0], [21068.0, 0.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[18619.0, 9965.0], [19131.0, 10518.0], [19167.0, 24687.0], [19203.0, 10535.5], [18499.0, 15696.0], [18839.0, 8742.0], [18911.0, 23696.0], [18919.0, 10958.5], [19363.0, 18415.0], [19007.0, 15344.5], [20007.0, 20131.0], [19691.0, 5153.0], [19511.0, 10448.0], [20287.0, 10488.0], [19543.0, 9000.0], [20163.0, 9784.0], [20107.0, 26485.0], [20087.0, 36757.0], [20039.0, 17827.5], [19739.0, 29664.0], [17930.0, 16532.0], [18114.0, 13794.0], [19026.0, 16751.0], [18706.0, 8200.0], [18746.0, 13226.0], [19342.0, 4427.0], [19062.0, 5974.0], [19078.0, 9214.0], [19030.0, 8554.0], [18966.0, 10682.5], [18998.0, 23085.0], [19282.0, 23289.0], [18610.0, 22751.0], [19298.0, 15457.0], [19318.0, 37201.0], [20266.0, 15772.0], [19794.0, 5754.0], [20286.0, 11651.0], [19790.0, 3814.0], [20006.0, 4074.0], [20318.0, 15098.0], [19530.0, 15383.0], [19606.0, 16542.0], [20002.0, 27260.0], [20050.0, 9448.0], [20034.0, 18942.0], [18325.0, 14121.0], [18369.0, 12864.0], [19105.0, 9223.0], [19085.0, 4299.0], [19113.0, 3891.5], [19117.0, 17742.5], [19197.0, 11377.0], [19145.0, 15533.0], [18489.0, 17873.0], [18621.0, 9844.0], [18721.0, 18953.0], [18861.0, 29653.0], [19057.0, 19923.0], [19077.0, 12708.0], [19425.0, 10780.5], [18973.0, 5406.0], [18969.0, 19188.0], [19337.0, 15344.0], [19221.0, 7272.0], [19289.0, 20258.0], [20397.0, 8263.0], [19909.0, 14203.0], [19785.0, 21536.0], [19937.0, 10718.0], [20197.0, 29630.0], [20045.0, 12981.0], [19989.0, 34308.0], [19993.0, 18158.0], [20053.0, 11852.0], [20177.0, 39136.0], [21049.0, 8108.0], [7437.0, 14498.5], [15296.0, 5209.0], [18296.0, 17714.5], [18932.0, 9976.0], [18612.0, 9463.0], [18992.0, 5681.5], [19168.0, 9351.0], [19188.0, 12955.0], [19184.0, 32959.0], [19140.0, 21159.0], [18692.0, 9515.0], [18752.0, 18891.0], [18860.0, 22510.0], [18792.0, 28606.5], [18500.0, 12169.0], [19380.0, 18530.0], [19300.0, 13009.0], [19072.0, 4848.0], [19004.0, 29751.0], [19056.0, 18949.0], [18952.0, 3783.0], [19388.0, 8261.0], [19552.0, 10138.0], [19668.0, 7463.0], [20288.0, 11094.0], [19708.0, 35572.0], [19768.0, 5740.0], [19720.0, 18952.0], [20368.0, 5034.0], [19956.0, 6946.0], [19836.0, 25825.0], [19644.0, 12767.0], [19628.0, 17724.0], [19584.0, 10598.0], [20064.0, 11729.0], [19996.0, 36802.0], [20128.0, 8588.0], [20108.0, 24453.5], [20068.0, 6978.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 21068.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 4360.0, "maxY": 39136.0, "series": [{"data": [[18259.0, 0.0], [19203.0, 0.0], [18995.0, 0.0], [18675.0, 0.0], [19059.0, 0.0], [18531.0, 0.0], [18451.0, 0.0], [18851.0, 0.0], [18499.0, 0.0], [19315.0, 0.0], [19363.0, 0.0], [19219.0, 0.0], [19123.0, 0.0], [19139.0, 0.0], [19523.0, 0.0], [20339.0, 0.0], [19987.0, 0.0], [20003.0, 0.0], [19811.0, 0.0], [19843.0, 0.0], [20115.0, 0.0], [20163.0, 0.0], [20051.0, 0.0], [20019.0, 0.0], [19731.0, 0.0], [19763.0, 0.0], [19491.0, 0.0], [19891.0, 0.0], [19923.0, 0.0], [19875.0, 0.0], [19571.0, 0.0], [19651.0, 0.0], [8817.0, 0.0], [18274.0, 0.0], [18226.0, 0.0], [18114.0, 0.0], [18978.0, 0.0], [19074.0, 0.0], [19042.0, 0.0], [18946.0, 0.0], [19026.0, 0.0], [19202.0, 0.0], [18706.0, 0.0], [18610.0, 0.0], [19170.0, 0.0], [19282.0, 0.0], [19266.0, 0.0], [19298.0, 0.0], [19362.0, 0.0], [20034.0, 0.0], [19906.0, 0.0], [19858.0, 0.0], [19874.0, 0.0], [20098.0, 0.0], [20194.0, 0.0], [20066.0, 0.0], [20050.0, 0.0], [20002.0, 0.0], [19794.0, 0.0], [19474.0, 0.0], [19922.0, 0.0], [20610.0, 0.0], [20786.0, 0.0], [18369.0, 0.0], [18353.0, 0.0], [19057.0, 0.0], [19393.0, 0.0], [19185.0, 0.0], [19121.0, 0.0], [19105.0, 0.0], [19073.0, 0.0], [19169.0, 0.0], [19425.0, 0.0], [18993.0, 0.0], [19009.0, 0.0], [18913.0, 0.0], [18721.0, 0.0], [18817.0, 0.0], [18465.0, 0.0], [18625.0, 0.0], [19825.0, 0.0], [19793.0, 0.0], [19857.0, 0.0], [19761.0, 0.0], [19745.0, 0.0], [19713.0, 0.0], [19617.0, 0.0], [20097.0, 0.0], [20065.0, 0.0], [20145.0, 0.0], [20177.0, 0.0], [19969.0, 0.0], [19985.0, 0.0], [20001.0, 0.0], [20017.0, 0.0], [20033.0, 0.0], [19905.0, 0.0], [19937.0, 0.0], [20641.0, 0.0], [4360.0, 0.0], [15296.0, 0.0], [17488.0, 0.0], [18128.0, 0.0], [18544.0, 0.0], [18896.0, 0.0], [18992.0, 0.0], [19040.0, 0.0], [19168.0, 0.0], [19184.0, 0.0], [19072.0, 0.0], [19056.0, 0.0], [18736.0, 0.0], [18752.0, 0.0], [18816.0, 0.0], [19296.0, 0.0], [19264.0, 0.0], [19200.0, 0.0], [19248.0, 0.0], [18960.0, 0.0], [18880.0, 0.0], [18832.0, 0.0], [18848.0, 0.0], [20368.0, 0.0], [19520.0, 0.0], [19792.0, 0.0], [19760.0, 0.0], [19856.0, 0.0], [20064.0, 0.0], [20016.0, 0.0], [20160.0, 0.0], [20192.0, 0.0], [20128.0, 0.0], [19984.0, 0.0], [20240.0, 0.0], [20288.0, 0.0], [19680.0, 0.0], [19552.0, 0.0], [19584.0, 0.0], [19648.0, 0.0], [20544.0, 0.0], [18359.0, 0.0], [18967.0, 0.0], [18551.0, 0.0], [18839.0, 0.0], [19175.0, 0.0], [18919.0, 0.0], [19511.0, 0.0], [19927.0, 0.0], [19495.0, 0.0], [19847.0, 0.0], [19895.0, 0.0], [20279.0, 0.0], [19559.0, 0.0], [19543.0, 0.0], [19975.0, 0.0], [20311.0, 0.0], [20023.0, 0.0], [20007.0, 0.0], [20039.0, 0.0], [20071.0, 0.0], [20087.0, 0.0], [20103.0, 0.0], [20183.0, 0.0], [20167.0, 0.0], [20135.0, 0.0], [19959.0, 0.0], [18982.0, 0.0], [19030.0, 0.0], [18998.0, 0.0], [18870.0, 0.0], [18966.0, 0.0], [19318.0, 0.0], [18774.0, 0.0], [18710.0, 0.0], [18694.0, 0.0], [19062.0, 0.0], [19078.0, 0.0], [19974.0, 0.0], [19990.0, 0.0], [19830.0, 0.0], [19862.0, 0.0], [20038.0, 0.0], [20054.0, 0.0], [20086.0, 0.0], [20134.0, 0.0], [20166.0, 0.0], [20150.0, 0.0], [20006.0, 0.0], [19814.0, 0.0], [19766.0, 0.0], [20262.0, 0.0], [19606.0, 0.0], [19926.0, 0.0], [19942.0, 0.0], [19910.0, 0.0], [20518.0, 0.0], [20614.0, 0.0], [18325.0, 0.0], [19269.0, 0.0], [19189.0, 0.0], [19077.0, 0.0], [19093.0, 0.0], [19061.0, 0.0], [19013.0, 0.0], [18645.0, 0.0], [18981.0, 0.0], [19413.0, 0.0], [18949.0, 0.0], [19221.0, 0.0], [18517.0, 0.0], [18693.0, 0.0], [18869.0, 0.0], [18853.0, 0.0], [20101.0, 0.0], [20005.0, 0.0], [20053.0, 0.0], [19909.0, 0.0], [19749.0, 0.0], [20197.0, 0.0], [20117.0, 0.0], [19989.0, 0.0], [20565.0, 0.0], [7437.0, 0.0], [18180.0, 0.0], [18212.0, 0.0], [19236.0, 0.0], [18532.0, 0.0], [18820.0, 0.0], [18660.0, 0.0], [19316.0, 0.0], [19364.0, 0.0], [19332.0, 0.0], [19300.0, 0.0], [19428.0, 0.0], [19380.0, 0.0], [18596.0, 0.0], [18612.0, 0.0], [19140.0, 0.0], [19092.0, 0.0], [19188.0, 0.0], [19060.0, 0.0], [18692.0, 0.0], [18740.0, 0.0], [18772.0, 0.0], [18884.0, 0.0], [18836.0, 0.0], [18916.0, 0.0], [18932.0, 0.0], [18500.0, 0.0], [20004.0, 0.0], [20052.0, 0.0], [20068.0, 0.0], [20132.0, 0.0], [19972.0, 0.0], [19908.0, 0.0], [19924.0, 0.0], [19956.0, 0.0], [19524.0, 0.0], [19588.0, 0.0], [19668.0, 0.0], [19652.0, 0.0], [19508.0, 0.0], [17211.0, 0.0], [18955.0, 0.0], [19003.0, 0.0], [19083.0, 0.0], [19051.0, 0.0], [18587.0, 0.0], [18747.0, 0.0], [19275.0, 0.0], [19371.0, 0.0], [19259.0, 0.0], [18619.0, 0.0], [19147.0, 0.0], [19131.0, 0.0], [19979.0, 0.0], [20155.0, 0.0], [20107.0, 0.0], [20059.0, 0.0], [20027.0, 0.0], [20043.0, 0.0], [20011.0, 0.0], [19771.0, 0.0], [19739.0, 0.0], [19963.0, 0.0], [19883.0, 0.0], [19643.0, 0.0], [19531.0, 0.0], [19691.0, 0.0], [20315.0, 0.0], [15397.0, 0.0], [17930.0, 0.0], [18170.0, 0.0], [19034.0, 0.0], [19402.0, 0.0], [19178.0, 0.0], [19146.0, 0.0], [18810.0, 0.0], [18554.0, 0.0], [19370.0, 0.0], [18746.0, 0.0], [19082.0, 0.0], [19098.0, 0.0], [18938.0, 0.0], [20058.0, 0.0], [19658.0, 0.0], [19674.0, 0.0], [19994.0, 0.0], [20234.0, 0.0], [20266.0, 0.0], [20154.0, 0.0], [20106.0, 0.0], [20170.0, 0.0], [20090.0, 0.0], [19770.0, 0.0], [19722.0, 0.0], [19738.0, 0.0], [19514.0, 0.0], [19530.0, 0.0], [19962.0, 0.0], [19482.0, 0.0], [19930.0, 0.0], [19914.0, 0.0], [19898.0, 0.0], [18041.0, 0.0], [18361.0, 0.0], [17785.0, 0.0], [18425.0, 0.0], [19337.0, 0.0], [18681.0, 0.0], [18937.0, 0.0], [19177.0, 0.0], [19113.0, 0.0], [19081.0, 0.0], [19145.0, 0.0], [19305.0, 0.0], [19289.0, 0.0], [19049.0, 0.0], [19401.0, 0.0], [19449.0, 0.0], [18969.0, 0.0], [19273.0, 0.0], [19225.0, 0.0], [18665.0, 0.0], [18489.0, 0.0], [18873.0, 0.0], [19961.0, 0.0], [19881.0, 0.0], [19785.0, 0.0], [19673.0, 0.0], [19625.0, 0.0], [19465.0, 0.0], [20361.0, 0.0], [19993.0, 0.0], [20105.0, 0.0], [20089.0, 0.0], [20073.0, 0.0], [19897.0, 0.0], [19945.0, 0.0], [21049.0, 0.0], [20665.0, 0.0], [16952.0, 0.0], [18296.0, 0.0], [19256.0, 0.0], [18936.0, 0.0], [19016.0, 0.0], [19096.0, 0.0], [19048.0, 0.0], [18792.0, 0.0], [18664.0, 0.0], [18600.0, 0.0], [19272.0, 0.0], [19240.0, 0.0], [19208.0, 0.0], [19448.0, 0.0], [19384.0, 0.0], [18952.0, 0.0], [18856.0, 0.0], [20424.0, 0.0], [19880.0, 0.0], [19848.0, 0.0], [19800.0, 0.0], [19768.0, 0.0], [19720.0, 0.0], [20088.0, 0.0], [20040.0, 0.0], [20056.0, 0.0], [20232.0, 0.0], [20408.0, 0.0], [19528.0, 0.0], [19544.0, 0.0], [20648.0, 0.0], [18623.0, 0.0], [19215.0, 0.0], [19279.0, 0.0], [19295.0, 0.0], [19359.0, 0.0], [18591.0, 0.0], [19439.0, 0.0], [19391.0, 0.0], [18879.0, 0.0], [18911.0, 0.0], [18943.0, 0.0], [18847.0, 0.0], [18991.0, 0.0], [19023.0, 0.0], [19007.0, 0.0], [19167.0, 0.0], [19135.0, 0.0], [19663.0, 0.0], [19503.0, 0.0], [19871.0, 0.0], [19791.0, 0.0], [19855.0, 0.0], [20271.0, 0.0], [19695.0, 0.0], [20287.0, 0.0], [19983.0, 0.0], [20063.0, 0.0], [20015.0, 0.0], [20111.0, 0.0], [20207.0, 0.0], [20191.0, 0.0], [19935.0, 0.0], [18238.0, 0.0], [19342.0, 0.0], [18894.0, 0.0], [18798.0, 0.0], [19214.0, 0.0], [18942.0, 0.0], [19022.0, 0.0], [19198.0, 0.0], [19118.0, 0.0], [19102.0, 0.0], [19054.0, 0.0], [19998.0, 0.0], [19982.0, 0.0], [20318.0, 0.0], [20046.0, 0.0], [20094.0, 0.0], [20014.0, 0.0], [20030.0, 0.0], [19790.0, 0.0], [19726.0, 0.0], [19694.0, 0.0], [20286.0, 0.0], [19950.0, 0.0], [19566.0, 0.0], [20510.0, 0.0], [18637.0, 0.0], [18605.0, 0.0], [18925.0, 0.0], [19085.0, 0.0], [19101.0, 0.0], [19197.0, 0.0], [19117.0, 0.0], [18621.0, 0.0], [19341.0, 0.0], [19389.0, 0.0], [19277.0, 0.0], [18973.0, 0.0], [19405.0, 0.0], [18589.0, 0.0], [18877.0, 0.0], [18813.0, 0.0], [18861.0, 0.0], [19981.0, 0.0], [20253.0, 0.0], [19869.0, 0.0], [20109.0, 0.0], [20157.0, 0.0], [20125.0, 0.0], [20397.0, 0.0], [20077.0, 0.0], [20045.0, 0.0], [20029.0, 0.0], [19533.0, 0.0], [19965.0, 0.0], [19789.0, 0.0], [19821.0, 0.0], [19837.0, 0.0], [20637.0, 0.0], [19420.0, 0.0], [19388.0, 0.0], [19004.0, 0.0], [18572.0, 0.0], [19068.0, 0.0], [19084.0, 0.0], [19196.0, 0.0], [19020.0, 0.0], [18732.0, 0.0], [18860.0, 0.0], [18892.0, 0.0], [19708.0, 0.0], [19996.0, 0.0], [19868.0, 0.0], [19932.0, 0.0], [19852.0, 0.0], [19788.0, 0.0], [19804.0, 0.0], [19836.0, 0.0], [20028.0, 0.0], [20124.0, 0.0], [20108.0, 0.0], [20076.0, 0.0], [20012.0, 0.0], [19964.0, 0.0], [19484.0, 0.0], [19644.0, 0.0], [19628.0, 0.0], [21068.0, 0.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[18619.0, 9965.0], [19131.0, 10518.0], [19167.0, 24687.0], [19203.0, 10535.5], [18499.0, 15696.0], [18839.0, 8742.0], [18911.0, 23696.0], [18919.0, 10958.5], [19363.0, 18415.0], [19007.0, 15344.5], [20007.0, 20131.0], [19691.0, 5153.0], [19511.0, 10448.0], [20287.0, 10488.0], [19543.0, 9000.0], [20163.0, 9784.0], [20107.0, 26485.0], [20087.0, 36757.0], [20039.0, 17827.5], [19739.0, 29664.0], [17930.0, 16532.0], [18114.0, 13794.0], [19026.0, 16751.0], [18706.0, 8200.0], [18746.0, 13226.0], [19342.0, 4427.0], [19062.0, 5974.0], [19078.0, 9214.0], [19030.0, 8554.0], [18966.0, 10682.5], [18998.0, 23085.0], [19282.0, 23289.0], [18610.0, 22751.0], [19298.0, 15457.0], [19318.0, 37201.0], [20266.0, 15772.0], [19794.0, 5754.0], [20286.0, 11651.0], [19790.0, 3814.0], [20006.0, 4074.0], [20318.0, 15098.0], [19530.0, 15383.0], [19606.0, 16542.0], [20002.0, 27260.0], [20050.0, 9448.0], [20034.0, 18942.0], [18325.0, 14121.0], [18369.0, 12864.0], [19105.0, 9223.0], [19085.0, 4299.0], [19113.0, 3891.0], [19117.0, 17742.5], [19197.0, 11377.0], [19145.0, 15533.0], [18489.0, 17873.0], [18621.0, 9844.0], [18721.0, 18953.0], [18861.0, 29653.0], [19057.0, 19923.0], [19077.0, 12708.0], [19425.0, 10780.5], [18973.0, 5406.0], [18969.0, 19188.0], [19337.0, 15344.0], [19221.0, 7272.0], [19289.0, 20258.0], [20397.0, 8263.0], [19909.0, 14203.0], [19785.0, 21536.0], [19937.0, 10718.0], [20197.0, 29629.0], [20045.0, 12981.0], [19989.0, 34308.0], [19993.0, 18158.0], [20053.0, 11852.0], [20177.0, 39136.0], [21049.0, 8108.0], [7437.0, 14498.5], [15296.0, 5209.0], [18296.0, 17714.5], [18932.0, 9975.0], [18612.0, 9463.0], [18992.0, 5681.5], [19168.0, 9351.0], [19188.0, 12955.0], [19184.0, 32959.0], [19140.0, 21159.0], [18692.0, 9515.0], [18752.0, 18891.0], [18860.0, 22510.0], [18792.0, 28606.5], [18500.0, 12169.0], [19380.0, 18530.0], [19300.0, 13009.0], [19072.0, 4848.0], [19004.0, 29751.0], [19056.0, 18949.0], [18952.0, 3783.0], [19388.0, 8261.0], [19552.0, 10138.0], [19668.0, 7463.0], [20288.0, 11094.0], [19708.0, 35572.0], [19768.0, 5740.0], [19720.0, 18952.0], [20368.0, 5034.0], [19956.0, 6946.0], [19836.0, 25825.0], [19644.0, 12767.0], [19628.0, 17724.0], [19584.0, 10598.0], [20064.0, 11729.0], [19996.0, 36802.0], [20128.0, 8588.0], [20108.0, 24419.0], [20068.0, 6978.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 21068.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 477.53333333333336, "minX": 1.76529336E12, "maxY": 19670.366666666665, "series": [{"data": [[1.76529378E12, 19087.583333333332], [1.7652936E12, 19663.65], [1.76529366E12, 19597.466666666667], [1.76529348E12, 19442.066666666666], [1.76529396E12, 18056.05], [1.76529354E12, 19502.85], [1.76529384E12, 19670.366666666665], [1.76529336E12, 477.53333333333336], [1.7652939E12, 19554.333333333332], [1.76529342E12, 19320.8], [1.76529372E12, 19449.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76529396E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 476.23333333333335, "minX": 1.76529336E12, "maxY": 19670.366666666665, "series": [{"data": [[1.76529378E12, 19087.566666666666], [1.7652936E12, 19663.75], [1.76529366E12, 19597.2], [1.76529348E12, 19442.133333333335], [1.76529396E12, 18056.366666666665], [1.76529354E12, 19503.433333333334], [1.76529384E12, 19670.366666666665], [1.76529336E12, 476.23333333333335], [1.7652939E12, 19554.35], [1.76529342E12, 19321.283333333333], [1.76529372E12, 19449.816666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76529396E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.76529336E12, "maxY": 19669.95, "series": [{"data": [[1.76529378E12, 0.5166666666666667], [1.7652936E12, 0.016666666666666666], [1.76529366E12, 0.21666666666666667], [1.76529348E12, 0.23333333333333334], [1.76529396E12, 0.6], [1.76529354E12, 0.016666666666666666], [1.76529384E12, 0.4166666666666667], [1.7652939E12, 0.43333333333333335], [1.76529342E12, 0.4166666666666667], [1.76529372E12, 0.75]], "isOverall": false, "label": "JDBC Request-failure", "isController": false}, {"data": [[1.76529378E12, 19087.05], [1.7652936E12, 19663.733333333334], [1.76529366E12, 19596.983333333334], [1.76529348E12, 19441.9], [1.76529396E12, 18055.766666666666], [1.76529354E12, 19503.416666666668], [1.76529384E12, 19669.95], [1.76529336E12, 476.23333333333335], [1.7652939E12, 19553.916666666668], [1.76529342E12, 19320.866666666665], [1.76529372E12, 19449.066666666666]], "isOverall": false, "label": "JDBC Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76529396E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.76529336E12, "maxY": 19669.95, "series": [{"data": [[1.76529378E12, 19087.05], [1.7652936E12, 19663.733333333334], [1.76529366E12, 19596.983333333334], [1.76529348E12, 19441.9], [1.76529396E12, 18055.766666666666], [1.76529354E12, 19503.416666666668], [1.76529384E12, 19669.95], [1.76529336E12, 476.23333333333335], [1.7652939E12, 19553.916666666668], [1.76529342E12, 19320.866666666665], [1.76529372E12, 19449.066666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.76529378E12, 0.5166666666666667], [1.7652936E12, 0.016666666666666666], [1.76529366E12, 0.21666666666666667], [1.76529348E12, 0.23333333333333334], [1.76529396E12, 0.6], [1.76529354E12, 0.016666666666666666], [1.76529384E12, 0.4166666666666667], [1.7652939E12, 0.43333333333333335], [1.76529342E12, 0.4166666666666667], [1.76529372E12, 0.75]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76529396E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

