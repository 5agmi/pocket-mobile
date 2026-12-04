import { Redirect } from "expo-router";

export default function HomeRedirect() {
    return (
        <Redirect
            href={{
                pathname: '/[...media]',
                params: { media: ['media'] }
            }} />
    )
}