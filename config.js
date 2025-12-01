var config = {
    // style: 'mapbox://styles/mapbox/streets-v12',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoianVhbmVzLXllZyIsImEiOiJjbHJocDBxd3MwMW9pMmpxcWc3aGlicmF5In0.TGFhvsDjCd8ZtwaihH1WfQ',
    showMarkers: true,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: true, //set true for enabling 3D maps.
    auto: false,
    title: 'Signal Optimization Analysis for Jasper Avenue Intersections (109 St to 111 St) ',
    subtitle: 'CIV E 614 - Traffic Operation and Control - Final Project Presentation',
    byline: 'Presented by Shambel Esheti, Jiehao Bi, & Juan Esteban Lamilla Cuellar',
    footer: 'Presented by Shambel Esheti, Jiehao Bi, & Juan Esteban Lamilla Cuellar for CIVE614 at the University of Alberta. <br>Data source: OpenStreetMap, Mapbox, City of Edmonton.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Jasper Avenue, Edmonton, AB',
            image: './assets/jasper_ave.jpg',
            description: `
                Jasper Avenue - Edmontons "Main Street" - is a major arterial road that runs through the heart of Edmonton, Alberta, Canada. Serving as a vital transportation corridor for commuters, residents, and businesses in the area.
                <br><br>
                <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                    <thead>
                        <tr style="border-bottom: 1px solid #ccc;">
                            <th style="text-align: left; padding: 5px;">Metric</th>
                            <th style="text-align: right; padding: 5px;">Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="padding: 5px;">Traffic Volume</td>
                            <td style="text-align: right; padding: 5px;">18,000 to 27,000 vehicles per day</td>
                        </tr>
                        <tr>
                            <td style="padding: 5px;">Lanes</td>
                            <td style="text-align: right; padding: 5px;">7</td>
                        </tr>
                        <tr>
                            <td style="padding: 5px;">Speed Limit</td>
                            <td style="text-align: right; padding: 5px;">40 km/h</td>
                        </tr>
                    </tbody>
                </table>
            `,            
            location: {
                center: [-113.50907, 53.53982],
                zoom: 10.63,
                pitch: 38.42,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: '111 St NW Intersection',
            image: './assets/111st.JPG',
            description: `
            <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="border-bottom: 1px solid #ccc;">
                        <th style="text-align: left; padding: 5px;">Approach</th>
                        <th style="text-align: right; padding: 5px;">Right</th>
                        <th style="text-align: right; padding: 5px;">Through</th>
                        <th style="text-align: right; padding: 5px;">Left</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px;">North</td>
                        <td style="text-align: right; padding: 5px;">129</td>
                        <td style="text-align: right; padding: 5px;">106</td>
                        <td style="text-align: right; padding: 5px;">21</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">South</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">East</td>
                        <td style="text-align: right; padding: 5px;">129</td>
                        <td style="text-align: right; padding: 5px;">633</td>
                        <td style="text-align: right; padding: 5px;">77</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">West</td>
                        <td style="text-align: right; padding: 5px;">16</td>
                        <td style="text-align: right; padding: 5px;">496</td>
                        <td style="text-align: right; padding: 5px;">23</td>
                    </tr>
                </tbody>
            </table>
            `,
            location: {
                center: [-113.51216, 53.54094],
                zoom: 18.23,
                pitch: 30,
                bearing: 90.40,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: '110 St NW Intersection',
            image: './assets/110st.JPG',
            description: `
            <b>Peak Hour Factor (PHF): 0.956</b>
            <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="border-bottom: 1px solid #ccc;">
                        <th style="text-align: left; padding: 5px;">TIME</th>
                        <th style="text-align: right; padding: 5px;">v15 Volume</th>
                        <th style="text-align: right; padding: 5px;">Hourly Volume</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px;">3:30-3:45</td>
                        <td style="text-align: right; padding: 5px;">392</td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">3:45-4:00</td>
                        <td style="text-align: right; padding: 5px;">419</td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:00-4:15</td>
                        <td style="text-align: right; padding: 5px;"><b>475*</b></td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:15-4:30</td>
                        <td style="text-align: right; padding: 5px;"><b>475*</b></td>
                        <td style="text-align: right; padding: 5px;">1761</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:30-4:45</td>
                        <td style="text-align: right; padding: 5px;">449</td>
                        <td style="text-align: right; padding: 5px;"><b>1818*</b></td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:45-5:00</td>
                        <td style="text-align: right; padding: 5px;">409</td>
                        <td style="text-align: right; padding: 5px;">1808</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">5:00-5:15</td>
                        <td style="text-align: right; padding: 5px;">434</td>
                        <td style="text-align: right; padding: 5px;">1767</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">5:15-5:30</td>
                        <td style="text-align: right; padding: 5px;">468</td>
                        <td style="text-align: right; padding: 5px;">1760</td>
                    </tr>
                </tbody>
            </table>
            <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="border-bottom: 1px solid #ccc;">
                        <th style="text-align: left; padding: 5px;">Approach</th>
                        <th style="text-align: right; padding: 5px;">Right</th>
                        <th style="text-align: right; padding: 5px;">Through</th>
                        <th style="text-align: right; padding: 5px;">Left</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px;">North</td>
                        <td style="text-align: right; padding: 5px;">62</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                        <td style="text-align: right; padding: 5px;">30</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">South</td>
                        <td style="text-align: right; padding: 5px;">41</td>
                        <td style="text-align: right; padding: 5px;">19</td>
                        <td style="text-align: right; padding: 5px;">36</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">East</td>
                        <td style="text-align: right; padding: 5px;">73</td>
                        <td style="text-align: right; padding: 5px;">827</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">West</td>
                        <td style="text-align: right; padding: 5px;">0</td>
                        <td style="text-align: right; padding: 5px;">716</td>
                        <td style="text-align: right; padding: 5px;">28</td>
                    </tr>
                </tbody>
            </table>
            `,
            location: {
                center: [-113.51029, 53.54094],
                zoom: 18.69,
                pitch: 32,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'right',
            hidden: false,
            title: '109 St NW Intersection',
            image: './assets/109st.JPG',
            description: `
            <b>Peak Hour Factor (PHF): 0.94448</b>
            <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="border-bottom: 1px solid #ccc;">
                        <th style="text-align: left; padding: 5px;">TIME</th>
                        <th style="text-align: right; padding: 5px;">v15 Volume</th>
                        <th style="text-align: right; padding: 5px;">Hourly Volume</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px;">3:30-3:45</td>
                        <td style="text-align: right; padding: 5px;">696</td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">3:45-4:00</td>
                        <td style="text-align: right; padding: 5px;">690</td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:00-4:15</td>
                        <td style="text-align: right; padding: 5px;">704</td>
                        <td style="text-align: right; padding: 5px;">...</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:15-4:30</td>
                        <td style="text-align: right; padding: 5px;">740</td>
                        <td style="text-align: right; padding: 5px;">2830</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:30-4:45</td>
                        <td style="text-align: right; padding: 5px;"><b>788*</b></td>
                        <td style="text-align: right; padding: 5px;">2922</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">4:45-5:00</td>
                        <td style="text-align: right; padding: 5px;">745</td>
                        <td style="text-align: right; padding: 5px;"><b>2977*</b></td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">5:00-5:15</td>
                        <td style="text-align: right; padding: 5px;">646</td>
                        <td style="text-align: right; padding: 5px;">2919</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">5:15-5:30</td>
                        <td style="text-align: right; padding: 5px;">759</td>
                        <td style="text-align: right; padding: 5px;">2938</td>
                    </tr>
                </tbody>
            </table>
            <table style="width:100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="border-bottom: 1px solid #ccc;">
                        <th style="text-align: left; padding: 5px;">Approach</th>
                        <th style="text-align: right; padding: 5px;">Right</th>
                        <th style="text-align: right; padding: 5px;">Through</th>
                        <th style="text-align: right; padding: 5px;">Left</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px;">North</td>
                        <td style="text-align: right; padding: 5px;">98</td>
                        <td style="text-align: right; padding: 5px;">717</td>
                        <td style="text-align: right; padding: 5px;">92</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">South</td>
                        <td style="text-align: right; padding: 5px;">22</td>
                        <td style="text-align: right; padding: 5px;">357</td>
                        <td style="text-align: right; padding: 5px;">228</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">East</td>
                        <td style="text-align: right; padding: 5px;">110</td>
                        <td style="text-align: right; padding: 5px;">550</td>
                        <td style="text-align: right; padding: 5px;">174</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px;">West</td>
                        <td style="text-align: right; padding: 5px;">258</td>
                        <td style="text-align: right; padding: 5px;">324</td>
                        <td style="text-align: right; padding: 5px;">97</td>
                    </tr>
                </tbody>
            </table>
            `,
            location: {
                center: [-113.50844, 53.54095],
                zoom: 18.34,
                pitch: 54.42,
                bearing: -90.77
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
