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

import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';

import Link from 'Component/Link';
import Menu from 'Component/Menu';
import {
    CartOverlay as SourceCartOverlay,
    HeaderComponent as SourceHeaderComponent,
    MyAccountOverlay as SourceMyAccountOverlay,
} from 'SourceComponent/Header/Header.component';
import { ReactElement } from 'Type/Common.type';

import { HeaderComponentProps } from './Header.type';

import './Header.override.style';

export const CartOverlay = SourceCartOverlay;
export const MyAccountOverlay = SourceMyAccountOverlay;

/** @namespace ScandipwaDemo/Component/Header/Component */
export class HeaderComponent extends SourceHeaderComponent {
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types, @scandipwa/scandipwa-guidelines/only-render-in-component
    __construct(props: HeaderComponentProps) {
        super.__construct?.(props);

        this.renderMap = {
            // @ts-ignore
            ...this.renderMap,
            logo: this.renderLogo.bind(this),
        };
    }

    renderBurgerMenuButton(): ReactElement | null {
        const { isMobile } = this.props.device;
        // @ts-ignore - extended props from container
        const { isMobileMenuOpen, toggleMobileMenu } = this.props;

        if (!isMobile) {
            return null;
        }

        const renderIcon = () => {
            if (isMobileMenuOpen) {
                return <CloseIcon style={ { fontSize: '28px' } } />;
            }

            return <MenuIcon style={ { fontSize: '28px' } } />;
        };

        return (
            <button
              block="Header"
              elem="BurgerButton"
              onClick={ toggleMobileMenu }
              aria-label={ __('Toggle Menu') }
            >
                { renderIcon() }
            </button>
        );
    }

    renderLogo(isVisible = false): ReactElement | null {
        const { isLoading } = this.props;

        if (isLoading) {
            return null;
        }

        return (
            <div block="Header" elem="MenuLogoWrapper">
                { this.renderBurgerMenuButton() }
                <Link
                  to="/"
                  aria-label={ __('Go to homepage by clicking on ScandiPWA logo') }
                  aria-hidden={ !isVisible }
                  tabIndex={ isVisible ? 0 : -1 }
                  block="Header"
                  elem="LogoWrapper"
                  mods={ { isVisible } }
                  key="logo"
                >
                    { this.renderLogoImage() }
                </Link>
            </div>
        );
    }

    handleBackdropKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
        // @ts-ignore - extended props from container
        const { toggleMobileMenu } = this.props;

        if (e.key === 'Escape' || e.key === 'Enter') {
            toggleMobileMenu();
        }
    };

    renderMobileMenuBackdrop(): ReactElement | null {
        // @ts-ignore - extended props from container
        const { isMobileMenuOpen, toggleMobileMenu } = this.props;
        const { device: { isMobile } } = this.props;

        if (!isMobile || !isMobileMenuOpen) {
            return null;
        }

        return (
            <div
              block="Header"
              elem="MobileMenuOverlay"
              onClick={ toggleMobileMenu }
              role="button"
              tabIndex={ 0 }
              aria-label={ __('Close menu') }
              onKeyDown={ this.handleBackdropKeyDown }
            />
        );
    }

    renderMobileMenuDrawer(): ReactElement | null {
        // @ts-ignore - extended props from container
        const { isMobileMenuOpen, toggleMobileMenu } = this.props;
        const { device: { isMobile } } = this.props;

        if (!isMobile || !isMobileMenuOpen) {
            return null;
        }

        return (
            <div block="Header" elem="MobileMenuDrawer">
                <div block="Header" elem="MobileMenuHeader">
                    <h2 block="Header" elem="MobileMenuTitle">
                        { __('Menu') }
                    </h2>
                    <button
                      block="Header"
                      elem="BurgerButton"
                      onClick={ toggleMobileMenu }
                      aria-label={ __('Close Menu') }
                    >
                        <CloseIcon style={ { fontSize: '28px' } } />
                    </button>
                </div>
                <div block="Header" elem="MobileMenuContent">
                    <Menu />
                </div>
            </div>
        );
    }

    render(): ReactElement {
        return (
            <>
                { super.render() }
                { this.renderMobileMenuBackdrop() }
                { this.renderMobileMenuDrawer() }
            </>
        );
    }
}

export default HeaderComponent;
