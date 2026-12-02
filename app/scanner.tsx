import { useCameraPermissions } from 'expo-camera'

export default function Scanner() {
    const [permission, requestPermission] = useCameraPermissions()
    const [status, setStatus] = useState<boolean>(false)
    
}