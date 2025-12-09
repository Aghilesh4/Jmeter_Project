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
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.5556842211257678, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.5017543859649123, 500, 1500, "http://localhost:1080/cgi-bin/welcome.pl?signOff=true"], "isController": false}, {"data": [0.0, 500, 1500, "Test scalability"], "isController": true}, {"data": [1.0, 500, 1500, "http://localhost:1080/webtours/header.html"], "isController": false}, {"data": [0.5361010830324909, 500, 1500, "http://localhost:1080/cgi-bin/nav.pl?page=menu&in=flights"], "isController": false}, {"data": [0.5127041742286751, 500, 1500, "http://localhost:1080/cgi-bin/reservations.pl?page=welcome"], "isController": false}, {"data": [0.0, 500, 1500, "Test response"], "isController": true}, {"data": [0.5439252336448598, 500, 1500, "http://localhost:1080/cgi-bin/login.pl?intro=true"], "isController": false}, {"data": [0.5432432432432432, 500, 1500, "http://localhost:1080/cgi-bin/welcome.pl?page=search"], "isController": false}, {"data": [0.0, 500, 1500, "Test throughput"], "isController": true}, {"data": [0.5289587184226741, 500, 1500, "http://localhost:1080/cgi-bin/reservations.pl"], "isController": false}, {"data": [0.5363288718929254, 500, 1500, "http://localhost:1080/cgi-bin/welcome.pl?page=menus"], "isController": false}, {"data": [0.991166077738516, 500, 1500, "http://localhost:1080/WebTours/home.html"], "isController": false}, {"data": [0.4544728434504792, 500, 1500, "http://localhost:1080/webtours/"], "isController": false}, {"data": [0.5423280423280423, 500, 1500, "http://localhost:1080/cgi-bin/nav.pl?in=home"], "isController": false}, {"data": [0.5627208480565371, 500, 1500, "http://localhost:1080/cgi-bin/login.pl"], "isController": false}, {"data": [0.5453703703703704, 500, 1500, "http://localhost:1080/cgi-bin/nav.pl?page=menu&in=home"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 9421, 0, 0.0, 1131.6054558963974, 0, 20123, 873.0, 1280.800000000001, 1551.8999999999996, 12851.900000000003, 78.5895425272782, 131.20735828064, 46.36189655091511], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["http://localhost:1080/cgi-bin/welcome.pl?signOff=true", 570, 0, 0.0, 1324.98947368421, 123, 5854, 818.5, 5714.8, 5746.45, 5792.0, 4.768876804015896, 4.773533910269818, 2.4496378895628528], "isController": false}, {"data": ["Test scalability", 332, 0, 0.0, 19636.2108433735, 12149, 30553, 19126.5, 26129.1, 26576.75, 27459.78, 2.997228466448194, 85.64910421688379, 30.13326861531656], "isController": true}, {"data": ["http://localhost:1080/webtours/header.html", 570, 0, 0.0, 32.66315789473683, 0, 332, 1.0, 241.0, 278.0, 322.0, 4.7653284732556385, 4.686216574773856, 2.3966251598893105], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/nav.pl?page=menu&in=flights", 554, 0, 0.0, 895.445848375451, 175, 1629, 911.0, 1245.5, 1334.5, 1580.7000000000003, 5.053176934162759, 8.630865681494791, 2.7535866496707224], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/reservations.pl?page=welcome", 551, 0, 0.0, 1007.75499092559, 210, 2498, 1022.0, 1381.2, 1502.0, 1851.1600000000003, 5.1134043579939865, 22.5708320476354, 2.791399449334608], "isController": false}, {"data": ["Test response", 10, 0, 0.0, 25539.499999999996, 18527, 33410, 25622.5, 33257.6, 33410.0, 33410.0, 0.29493305019760513, 8.427942325842034, 2.9651716326018995], "isController": true}, {"data": ["http://localhost:1080/cgi-bin/login.pl?intro=true", 1070, 0, 0.0, 944.1859813084109, 142, 13115, 932.0, 1206.0, 1303.6999999999996, 1571.2199999999993, 9.584979351983732, 10.80184867769835, 5.148182269131888], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/welcome.pl?page=search", 555, 0, 0.0, 838.4180180180176, 141, 1626, 851.0, 1123.6000000000001, 1239.3999999999999, 1476.4799999999975, 5.017039856087794, 4.130238865900401, 2.7093975004067867], "isController": false}, {"data": ["Test throughput", 168, 0, 0.0, 14074.535714285705, 3866, 32481, 13057.0, 25812.0, 31808.4, 32417.52, 1.3995218300414025, 39.99256959601303, 14.070387929957265], "isController": true}, {"data": ["http://localhost:1080/cgi-bin/reservations.pl", 1623, 0, 0.0, 977.0800985828713, 175, 1936, 1019.0, 1282.0, 1392.6, 1590.28, 15.276731927710843, 41.6536721838526, 12.427677016660391], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/welcome.pl?page=menus", 523, 0, 0.0, 862.2007648183566, 175, 1769, 863.0, 1227.8000000000002, 1323.3999999999999, 1566.56, 5.014814317630476, 4.030461116611213, 2.703298343097679], "isController": false}, {"data": ["http://localhost:1080/WebTours/home.html", 566, 0, 0.0, 165.6996466431095, 0, 12301, 58.0, 70.0, 110.64999999999998, 3728.9800000004216, 5.011155576017282, 8.118702508565889, 2.6474952799075684], "isController": false}, {"data": ["http://localhost:1080/webtours/", 626, 0, 0.0, 5157.752396166134, 0, 20123, 1522.5, 13109.400000000001, 13717.15, 18347.68, 5.22843063559676, 3.3889565324062474, 2.57336820345778], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/nav.pl?in=home", 567, 0, 0.0, 926.4003527336856, 151, 12482, 868.0, 1170.3999999999999, 1328.8000000000002, 1569.2000000000005, 4.9872898873241915, 8.543369273852353, 2.654368152921567], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/login.pl", 566, 0, 0.0, 813.56183745583, 143, 1453, 845.0, 1114.3, 1192.85, 1338.66, 5.011111209483926, 5.064932859631338, 3.5821615286545256], "isController": false}, {"data": ["http://localhost:1080/cgi-bin/nav.pl?page=menu&in=home", 1080, 0, 0.0, 939.8388888888878, 189, 13420, 893.5, 1146.9, 1251.0, 1604.19, 9.616754523436386, 16.4255440311565, 5.2122058208078075], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 9421, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
