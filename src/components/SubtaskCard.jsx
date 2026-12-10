import { View, Text } from "react-native";

export default function SubtaskCard({subtasks}) {
console.log(subtasks.title)
    return (
        <View>
            <Text>{subtasks.title}</Text>
            
        </View>
    )
}