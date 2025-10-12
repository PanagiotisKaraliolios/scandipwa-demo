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

import { connect } from 'react-redux';
import { Dispatch } from 'redux';

import {
    DEFAULT_HEADER_STATE as SOURCE_DEFAULT_HEADER_STATE,
    HeaderContainer as SourceHeaderContainer,
    mapDispatchToProps as sourceMapDispatchToProps,
    mapStateToProps as sourceMapStateToProps,
} from 'SourceComponent/Header/Header.container';
import { RootState } from 'Util/Store/Store.type';

import {
    HeaderComponentProps,
    HeaderContainerMapStateProps,
    HeaderContainerProps,
    HeaderContainerState,
    HeaderMapDispatchToProps,
} from './Header.type';

export const DEFAULT_HEADER_STATE = SOURCE_DEFAULT_HEADER_STATE;

/** @namespace ScandipwaDemo/Component/Header/Container/mapStateToProps */
export const mapStateToProps = (state: RootState): HeaderContainerMapStateProps => ({
    ...sourceMapStateToProps(state),
});

/** @namespace ScandipwaDemo/Component/Header/Container/mapDispatchToProps */
export const mapDispatchToProps = (dispatch: Dispatch): HeaderMapDispatchToProps => ({
    ...sourceMapDispatchToProps(dispatch),
});

/** @namespace ScandipwaDemo/Component/Header/Container */
export class HeaderContainer extends SourceHeaderContainer {
    __construct(props: HeaderContainerProps): void {
        super.__construct?.(props);

        this.state = {
            ...this.state,
            // @ts-ignore - extending parent state
            isMobileMenuOpen: false,
        };
    }

    toggleMobileMenu = (): void => {
        // @ts-ignore - extending parent state
        const { isMobileMenuOpen = false } = this.state;

        this.setState({
            ...this.state,
            isMobileMenuOpen: !isMobileMenuOpen,
        } as HeaderContainerState);
    };

    containerProps(): HeaderComponentProps {
        const parentProps = (super.containerProps?.() ?? {}) as HeaderComponentProps;

        return {
            ...parentProps,
            // @ts-ignore - extending parent state
            isMobileMenuOpen: Boolean(this.state.isMobileMenuOpen),
            toggleMobileMenu: this.toggleMobileMenu,
        };
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(HeaderContainer);
