/*
 * @Author: zhanglichun 954751293@qq.com
 * @Date: 2026-07-03 10:36:51
 * @LastEditors: zhanglichun 954751293@qq.com
 * @LastEditTime: 2026-11-29 11:45:00
 * @FilePath: \project\config\project-examples.js
 * @Description: 案例分组与排序，按 WebGIS 前端岗位相关度排列
 */
import { FILE_HOST, HOST } from "./host.js";

export default [
    {
        gid: 'cesiumGroup',
        group: 'WebGIS 与三维可视化',
        group_en: 'WebGIS & 3D',
        pid: 'cesium',
        name: 'cesium',
        name_en: 'cesium',
        children: [

            {
                id: 'cesium-radar',
                name: 'Cesium 雷达电磁仿真',
                name_en: 'cesium-radar',
                tip: '基于 Cesium 实现雷达扫描、干扰机、电磁波与雷达组网的三维电磁效果',
                // tag: TEXTS['smartCity'],
                author: 'zlc-0330',
                openUrl: HOST + 'cesium-radar/',  // 直接打开打包后的页面
                // githubUrl: 'https://github.com/zlc-0330/mapbox-encap',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/cesium-radar.png',
            },
            {
                id: 'cesiumExample',
                name: 'Cesium 三维地球示例',
                name_en: 'cesiumExample',
                tip: 'Cesium 三维地球示例：地球加载、图层叠加、交互与常用 API 用法沉淀',
                // tag: TEXTS['smartCity'],
                author: 'zlc-0330',
                openUrl: HOST + 'cesium-example/',  // 直接打开打包后的页面
                githubUrl: 'https://github.com/zlc-0330/cesium-example',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/cesium-example.png',
            },
            {
                id: 'dt-imes',
                name: '智能机理可视化',
                name_en: 'dt-imes',
                // tag: TEXTS['dt_imes'],
                tip: '智能机理可视化：三维场景下的智能机理数据展示与交互',
                author: 'zlc-0330',
                openUrl: HOST + 'dt-imes/',  // 直接打开打包后的页面
                githubUrl: 'https://github.com/zlc-0330/dt-imes',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/dt-imes.png',

            },
            {
                id: 'medium-model',
                name: '介质模型可视化',
                name_en: 'medium-model',
                tip: '基于 MEarth 实现地形开挖、热力图等介质效果的三维可视化组合',
                // tag: TEXTS['smartCity'],
                author: 'zlc-0330',
                openUrl: HOST + 'medium-model/',  // 直接打开打包后的页面
                // githubUrl: 'https://github.com/zlc-0330/mapbox-encap',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/medium-model.png',
            },
            {
                id: 'mapbox-encap',
                name: 'Mapbox 常用方法封装',
                name_en: 'mapbox-encap',
                tip: 'Mapbox GL JS 常用能力封装：地图加载、图层与交互的工程化沉淀',
                // tag: TEXTS['smartCity'],
                author: 'zlc-0330',
                openUrl: HOST + 'mapbox-encap/',  // 直接打开打包后的页面
                githubUrl: 'https://github.com/zlc-0330/mapbox-encap',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/mapbox-encap.png',
            },
            {
                id: 'file-upload',
                name: '文件上传',
                name_en: 'file-upload',
                tip: '阿里云文件上传能力的前端实现，含上传交互与状态管理',
                // tag: TEXTS['smartCity'],
                author: 'zlc-0330',
                openUrl: HOST + 'file-upload/',  // 直接打开打包后的页面
                githubUrl: 'https://github.com/zlc-0330/file-upload',
                // openUrl: 'https://gltf-viewer.donmccurdy.com/',
                image: HOST + 'files/images/file-upload.png',
            },


        ]
    },

];
