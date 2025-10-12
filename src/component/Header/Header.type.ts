/**
 * ScandiPWA - Progressive Web App for Magento
 *
 * Copyright © Scandiweb, Inc. All rights reserved.
 * See LICENSE for license details.
 *
 * @license OSL-3.0 (Open Software License ("OSL") v. 3.0)
 * @package scandipwa/scandipwa
 * @link https://github.com/scandipwa/scandipwa
 */

import {
    HeaderComponentProps as SourceHeaderComponentProps,
    HeaderContainerMapStateProps as SourceHeaderContainerMapStateProps,
    HeaderContainerProps as SourceHeaderContainerProps,
    HeaderContainerPropsKeys,
    HeaderContainerState as SourceHeaderContainerState,
    HeaderMapDispatchToProps as SourceHeaderMapDispatchToProps,
} from 'SourceComponent/Header/Header.type';

export type HeaderContainerMapStateProps = SourceHeaderContainerMapStateProps;
export type HeaderMapDispatchToProps = SourceHeaderMapDispatchToProps;
export type HeaderContainerProps = SourceHeaderContainerProps;

export interface HeaderContainerState extends SourceHeaderContainerState {
    isMobileMenuOpen?: boolean;
}

export interface HeaderComponentProps extends SourceHeaderComponentProps {
    isMobileMenuOpen: boolean;
    toggleMobileMenu: () => void;
}

export type { HeaderContainerPropsKeys };
