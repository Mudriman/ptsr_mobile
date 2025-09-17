// common/Button.tsx
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  onClick,
  disabled = false,
  loading = false,
  icon,
  children,
}) => {
  const variants = {
    primary: {
      backgroundColor: disabled ? '#9CA3AF' : '#4F46E5',
      borderColor: 'transparent',
      textColor: '#FFFFFF',
    },
    secondary: {
      backgroundColor: disabled ? '#F3F4F6' : '#E5E7EB',
      borderColor: 'transparent',
      textColor: disabled ? '#9CA3AF' : '#374151',
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: disabled ? '#D1D5DB' : '#4F46E5',
      textColor: disabled ? '#9CA3AF' : '#4F46E5',
    },
  };

  const sizes = {
    sm: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      fontSize: 14,
    },
    md: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      fontSize: 16,
    },
    lg: {
      paddingVertical: 16,
      paddingHorizontal: 24,
      fontSize: 18,
    },
  };

  const currentVariant = variants[variant];
  const currentSize = sizes[size];

  return (
    <TouchableOpacity
      onPress={onClick}
      disabled={disabled || loading}
      style={{
        backgroundColor: currentVariant.backgroundColor,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor: currentVariant.borderColor,
        borderRadius: 12,
        paddingVertical: currentSize.paddingVertical,
        paddingHorizontal: currentSize.paddingHorizontal,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        width: fullWidth ? '100%' : undefined,
        opacity: disabled ? 0.6 : 1,
        shadowColor: variant === 'primary' && !disabled ? '#4F46E5' : 'transparent',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: variant === 'primary' && !disabled ? 2 : 0,
      }}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={currentVariant.textColor} size="small" />
      ) : (
        <>
          {icon && (
            <View style={{ marginRight: 8 }}>
              {icon}
            </View>
          )}
          <Text style={{
            color: currentVariant.textColor,
            fontSize: currentSize.fontSize,
            fontWeight: '600',
            textAlign: 'center',
          }}>
            {children}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};