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

const getOptionImage = (optionType) => {
    const imageMap = {
        'CPU': intelI3,
        'GPU': nvidiaTx4060,
        'RAM': ramImage,
        'Storage': ssdImage,
        'Case': airflowCase
    }
    return imageMap[optionType] || null
}

export default getOptionImage
