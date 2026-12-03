/*
 * @Author: zhanglichun 954751293@qq.com
 * @Date: 2026-07-03 10:31:50
 * @LastEditors: zhanglichun 954751293@qq.com
 * @LastEditTime: 2026-11-29 11:44:00
 * @FilePath: \project\config\links.js
 * @Description: 站点名与个人导航链接配置
 */
import { HOST, FILE_HOST } from "./host.js"

// 企业可根据自己的需求修改url 成自己的导航地址 链接
export default {
    // 左上角图标及名称
    site: {
        name: '作品集',
        url: 'https://github.com/zlc-0330/project',
        logo: HOST + 'files/site/globe.svg',
        footName: '- Home',
        footLink: HOST,
        links: [
            { name: 'GitHub', url: 'https://github.com/zlc-0330' },
            { name: 'Email', url: 'mailto:954751293@qq.com' },
            { name: '简历', url: HOST + 'files/resume/resume.pdf' }
        ]
    },
    links: [

        // {
        //     name: '🏡' + TEXTS['openThree'],
        //     url: 'https://openthree.github.io/three-cesium-links/'
        // },

        // {
        //     name: '🍁' + TEXTS['编辑器'],
        //     url: 'https://z2586300277.github.io/editor-docs/'
        // },

        // {
        //     name: '🏡' + TEXTS['officials'],
        //     url: 'https://openthree.github.io/three-official-examples'
        // },

        // {
        //     name: '🔥WebGPU',
        //     url: 'https://openthree.github.io/webgpu'
        // },

        // {
        //     name: '📦Three',
        //     children: [
        //         {
        //             name: '🏡Home',
        //             url: 'https://threejs.org/'
        //         },
        //         {
        //             name: '📚Documents',
        //             url: 'https://threejs.org/docs/index.html#manual/en/introduction/Creating-a-scene'
        //         },
        //         {
        //             name: '🐘Examples',
        //             url: 'https://threejs.org/examples/#webgl_animation_keyframes',
        //         },
        //     ]
        // },

        // {
        //     name: '🌐Cesium',
        //     children: [
        //         {
        //             name: '🏡Home',
        //             url: 'https://cesium.com/cesiumjs/'
        //         },
        //         {
        //             name: '🏠中文网',
        //             url: 'http://cesium.xin/'
        //         },
        //         {
        //             name: '📚Documents',
        //             url: 'https://cesium.com/docs/cesiumjs-ref-doc/'
        //         },
        //         {
        //             name: '🐘Examples',
        //             url: 'https://sandcastle.cesium.com/'
        //         },
        //     ]
        // },


        // {
        //     name: '✋ ' + TEXTS['提交作品'],
        //     url: 'https://z2586300277.github.io/submit/submit.html'
        // }

    ]
}
