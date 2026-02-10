import { Redirect } from 'expo-router';

export default function Index() {
    // TODO: Check if logged in
    return <Redirect href="/auth/login" />;
}
