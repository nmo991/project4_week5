const compatibility = {
    'Intel Core i3-12100F': ['AMD RX 6500 XT'],
    'AMD Ryzen 5 5600X': ['AMD RX 6500 XT', 'NVIDIA RTX 4060'],
    'Intel Core i7-13700K': ['NVIDIA RTX 4060', 'AMD RX 7800 XT'],
    'AMD Ryzen 9 7950X': ['AMD RX 7800 XT', 'NVIDIA RTX 4090']
}

export const isCpuGpuCompatible = (cpu, gpu) => {
    if (!cpu || !gpu) return true

    const allowedGpus = compatibility[cpu]
    if (!allowedGpus) return false

    return allowedGpus.includes(gpu)
}

export default compatibility
