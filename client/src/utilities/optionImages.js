import intelI3 from '../assets/cpu/intel-i3.webp'
import intelI7 from '../assets/cpu/intel-i7.webp'
import amdRyzen5 from '../assets/cpu/amd-5600x.jpg'
import amdRyzen7 from '../assets/cpu/amd-7950.png'

import nvidiaTx4060 from '../assets/gpu/nvidia-4060.png'
import nvidiaRtx4090 from '../assets/gpu/rtx-4090.png'
import amdRx6500 from '../assets/gpu/amd-6500.png'
import amdRx7800 from '../assets/gpu/amd-7800.png'

import ramImage from '../assets/ram.png'
import ssdImage from '../assets/ssd.png'

import airflowCase from '../assets/airflow.png'
import glassCase from '../assets/glass.png'

const cpuMap = {
    'Intel Core i3-12100F': intelI3,
    'Intel i5': intelI3,
    'Intel Core i7-13700K': intelI7,
    'Intel i7': intelI7,
    'AMD Ryzen 5 5600X': amdRyzen5,
    'AMD Ryzen 5': amdRyzen5,
    'AMD Ryzen 9 7950X': amdRyzen7,
    'AMD Ryzen 7': amdRyzen7
}

const gpuMap = {
    'NVIDIA RTX 4060': nvidiaTx4060,
    'NVIDIA RTX 4070': nvidiaTx4060,
    'NVIDIA RTX 4090': nvidiaRtx4090,
    'AMD RX 6500 XT': amdRx6500,
    'AMD RX 7600': amdRx6500,
    'AMD RX 7700 XT': amdRx7800,
    'AMD RX 7800 XT': amdRx7800
}

const ramMap = {
    '4 GB': ramImage,
    '8 GB': ramImage,
    '16GB': ramImage,
    '32GB': ramImage
}

const storageMap = {
    '512GB': ssdImage,
    '512 GB': ssdImage,
    '1TB': ssdImage,
    '2TB': ssdImage
}

const caseMap = {
    'Airflow Case': airflowCase,
    'RGB Glass Case': glassCase
}

const fallbackByType = {
    CPU: intelI3,
    GPU: nvidiaTx4060,
    RAM: ramImage,
    Storage: ssdImage,
    Case: airflowCase
}

const getOptionImage = (optionType, optionValue = '') => {
    const mapByType = {
        CPU: cpuMap,
        GPU: gpuMap,
        RAM: ramMap,
        Storage: storageMap,
        Case: caseMap
    }

    const selectedMap = mapByType[optionType] || {}
    return selectedMap[optionValue] || fallbackByType[optionType] || null
}

export default getOptionImage
