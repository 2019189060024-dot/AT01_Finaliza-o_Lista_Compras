import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#d0d2d8',
        alignItems: "center",
        paddingTop: 62,
    },
    logo: {
        maxWidth: 134,
        maxHeight: 34,
    },
    form: {
        width: "100%",
        paddingHorizontal: 16,
        gap: 10,
        marginTop: 42,
    },
    content: {
        flex: 1,
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        marginTop: 24,
    },
    headerFilters: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },
    filtersGroup: {
        flexDirection: "row",
        gap: 20,
    },
    clearText: {
        color: "#94A3B8",
        fontSize: 14,
        fontWeight: "500",
    },
    list: {
        flex: 1,
        width: "100%",
    }
});