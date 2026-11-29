import { useTheme } from "../../context/ThemeContext.js";
import { StyleSheet, Text } from "react-native";

export default function Heading({ children, style, ...props}) {
        const { theme } = useTheme();
    
    return (
        <Text style={[styles.heading, style]} {...props}>
            {children}
        </Text>
    );
}

const styles = StyleSheet.create({
    heading: {
        fontSize: 15,
        fontWeight: '700',
        color: '#000'
    }
})