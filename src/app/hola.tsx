import { View } from 'react-native';

import { Screen } from '@/layout/common/screen';
import { Text } from '@/ui/common/text';

export default function HolaScreen() {
    return (
        <Screen>
            <View className="flex-1 items-center justify-center gap-2 px-6">
                <Text className="text-center text-4xl font-bold text-brand-navy dark:text-white">
                    Hola Comunidad DS3
                </Text>
                <Text className="text-base text-ink-muted dark:text-ink-muted-dark">
                    Esta es la pantalla de prueba.
                </Text>
            </View>
        </Screen>
    );
}
