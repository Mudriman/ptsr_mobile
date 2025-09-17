import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';

export interface StatItem {
    value: string;
    label: string;
    trend?: string;
}

interface ProfileCardProps {
    userName?: string;
    userEmail?: string;
    memberSince?: string;
    stats?: StatItem[];
    onEditPress?: () => void;
    isOnline?: boolean;
    avatarUrl?: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
    userName = "Александр",
    userEmail = "alex@example.com",
    memberSince = "2 недели",
    stats = [],
    onEditPress,
    isOnline = true,
    avatarUrl = ''
}) => {
    return (
        <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
                <View style={styles.avatarContainer}>
                    {avatarUrl ? (
                        <Image
                            source={{ uri: avatarUrl }}
                            style={styles.avatar}
                        />
                    ) : (
                        <View style={styles.avatar}>
                            <AntDesign name="user" size={32} color="#4F46E5" />
                        </View>
                    )}
                    {isOnline && <View style={styles.onlineIndicator} />}
                </View>
                <View style={styles.profileInfo}>
                    <Text style={styles.profileName} numberOfLines={1}>
                        {userName}
                    </Text>
                    <Text style={styles.profileEmail} numberOfLines={1}>
                        {userEmail}
                    </Text>
                    <View style={styles.memberSince}>
                        <AntDesign name="calendar" size={12} color="#E0E7FF" />
                        <Text style={styles.memberSinceText}>
                            С нами {memberSince}
                        </Text>
                    </View>
                </View>
                {onEditPress && (
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={onEditPress}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <AntDesign name="edit" size={16} color="#4F46E5" />
                    </TouchableOpacity>
                )}
            </View>

            {stats.length > 0 && (
                <View style={styles.statsRow}>
                    {stats.map((stat, index) => (
                        <View key={index} style={styles.statItem}>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <Text style={styles.statLabel}>{stat.label}</Text>
                            {stat.trend && (
                                <View style={styles.trendContainer}>
                                    <AntDesign name="caretup" size={10} color="#10B981" />
                                    <Text style={styles.trendText}>{stat.trend}</Text>
                                </View>
                            )}
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    profileCard: {
        backgroundColor: "#4F46E5",
        borderRadius: 20,
        padding: 20,
        marginBottom: 24,
        shadowColor: "#4F46E5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    profileHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 20,
    },
    avatarContainer: {
        position: "relative",
        marginRight: 12,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#FFFFFF",
    },
    onlineIndicator: {
        position: "absolute",
        bottom: 2,
        right: 2,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: "#10B981",
        borderWidth: 2,
        borderColor: "#4F46E5",
    },
    profileInfo: {
        flex: 1,
        marginRight: 8,
    },
    profileName: {
        fontSize: 20,
        fontWeight: "700",
        color: "#FFFFFF",
        marginBottom: 2,
    },
    profileEmail: {
        fontSize: 14,
        color: "#E0E7FF",
        marginBottom: 6,
    },
    memberSince: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    memberSinceText: {
        fontSize: 12,
        color: "#A5B4FC",
    },
    editButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: 16,
        padding: 16,
        gap: 8,
    },
    statItem: {
        alignItems: "center",
        flex: 1,
        minWidth: 60,
    },
    statValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "#FFFFFF",
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: "#E0E7FF",
        textAlign: "center",
        marginBottom: 4,
    },
    trendContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 2,
    },
    trendText: {
        fontSize: 10,
        color: "#10B981",
        fontWeight: "600",
    },
});